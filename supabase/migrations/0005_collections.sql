-- 0005_collections.sql -- posts, students, calendar_events
--
-- Localization decision for collections: option (a), a `locale` column per row
-- (en/ne/bo as separate rows), overriding the JSONB approach used for singletons.
-- Rationale: collections are queried/filtered per locale (e.g. "published posts in
-- Nepali"), which a per-row enum column indexes directly, whereas singletons are
-- always fetched whole-page in all locales at once (see 0004 header).
--
-- Soft-delete decision: `deleted_at` exists on collections only (posts, students,
-- calendar_events, media). Rows are removed from public listings by filtering
-- deleted_at IS NULL in RLS (see 0008) instead of hard DELETE, preserving history
-- for the audit trail; singletons/settings/admins are never soft-deleted.
--
-- Column names are snake_case versions of the existing TypeScript shapes:
--   posts           <- SchoolPost         (shared/schoolData.ts)
--   students        <- studentsData items (admin/src/lib/content.ts)
--   calendar_events <- SchoolEvent        (shared/schoolData.ts)
-- Legacy numeric ids become uuid PKs; legacy 'Published'/'Draft'/'Review' status
-- strings become content_status (see 0002 header for the mapping).

create table public.posts (
    id uuid primary key default gen_random_uuid(),
    -- Unique index on slug also serves as the posts(slug) lookup index.
    slug text not null unique,
    locale public.locale not null default 'en',
    post_type public.post_type not null default 'updates',
    -- TS `category` kept verbatim (free text) alongside the normalized post_type enum.
    category text not null default '',
    title text not null,
    excerpt text not null default '',
    -- Rich-text HTML body (TS `content`); sanitized app-side today, unchanged here.
    content text not null default '',
    author text not null default '',
    -- TS `image` (string | null).
    image_url text,
    views integer not null default 0 check (views >= 0),
    status public.content_status not null default 'draft',
    -- TS `date` (string) becomes published_at when the post is published.
    published_at timestamptz,
    deleted_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id)
);

create index posts_status_published_at_idx on public.posts (status, published_at);

create table public.students (
    id uuid primary key default gen_random_uuid(),
    locale public.locale not null default 'en',
    -- TS rollNo, e.g. 'TMS-2024-001'. Unique among live (non-soft-deleted) rows.
    roll_no text not null,
    -- TS `name`.
    full_name text not null,
    -- TS `class` ('Nursery','LKG','UKG','1'..'10' per classList in content.ts).
    class_level text not null default '',
    section text not null default '',
    date_of_birth date,
    gender text not null default '',
    parent_name text not null default '',
    parent_contact text not null default '',
    address text not null default '',
    grade text not null default '',
    admission_date date,
    -- TS `avatar` (initials, e.g. 'AS').
    avatar text not null default '',
    status public.content_status not null default 'draft',
    deleted_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id)
);

create unique index students_roll_no_live_idx
    on public.students (roll_no) where deleted_at is null;
create index students_status_idx on public.students (status);

create table public.calendar_events (
    id uuid primary key default gen_random_uuid(),
    locale public.locale not null default 'en',
    title text not null,
    description text not null default '',
    -- TS `date` (date-only string) becomes starts_at; ends_at is new/optional.
    starts_at timestamptz not null,
    ends_at timestamptz,
    -- TS `type` ('meeting' | 'exam' | 'event' | 'holiday' in seed data): kept as text.
    event_type text not null default 'event',
    -- TS `color` (Tailwind badge class such as 'bg-primary'): kept verbatim.
    color text not null default '',
    location text not null default '',
    status public.content_status not null default 'draft',
    deleted_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (ends_at is null or ends_at >= starts_at)
);

create index calendar_events_starts_at_idx on public.calendar_events (starts_at);
create index calendar_events_status_starts_at_idx on public.calendar_events (status, starts_at);
