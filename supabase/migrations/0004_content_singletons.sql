-- 0004_content_singletons.sql -- one table per singleton content entity in shared/
--
-- Decision: localization uses option (b), a `translations` JSONB column keyed by
-- locale ('en'/'ne'/'bo'), each value matching that entity's *Text type in shared/.
-- Rationale: singletons are always read whole (every page section renders all of its
-- fields for the active locale) and are edited one section at a time in the admin,
-- so a per-locale JSONB keeps each section in a single row with a fixed slug and
-- avoids 28 x 3 near-empty rows or 28 separate translation tables. Collections take
-- the opposite approach (per-row locale column, see 0005) because they are filtered
-- by locale/status in queries.
--
-- Singleton = exactly one live row per table, addressed by its fixed slug
-- (slug = table name, enforced by the unique constraint). Field-level shape lives
-- in `translations` and mirrors shared/* Text types; supabase/seed.sql inserts one
-- published row per table with empty values in that shape.
-- Non-localized extras that exist in today's localStorage model (e.g. uploaded
-- photos stored next to the text) belong in `media` (0003), referenced from JSON
-- by later passes, so they are not duplicated per locale here.

create table public.about_cta (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.about_guidance (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.about_hero (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.about_roots (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.about_what_we_do (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.about_who_we_are (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.admission_form (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.admission_hero (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.contact_hero (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.contact_info_form (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.donate_bank (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.donate_cta (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.donate_hero (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.donate_why (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.expenses (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.gallery (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.home_cta (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.home_foundation (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.home_graduates (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.home_hero (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.home_hero_text (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.home_intro (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.home_leadership (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.programs_academics (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.programs_grade_levels (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.programs_hero (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.students_districts (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

create table public.students_hero (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    status public.content_status not null default 'draft',
    translations jsonb not null default '{"en": {}, "ne": {}, "bo": {}}'::jsonb,
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    check (translations ? 'en' and translations ? 'ne' and translations ? 'bo')
);

