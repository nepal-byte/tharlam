-- 0003_core.sql -- admins, settings, media
--
-- Decision: admin gating uses a separate `admins` table linked to auth.users(id)
-- (option b), checked via public.is_admin() (defined in 0008_rls.sql), rather than
-- app_metadata.role. Rationale: admins are queryable/auditable in SQL, seeding an
-- admin is a plain INSERT once the auth user exists in Pass 3, and revoking access
-- is a row delete/is_active flip without rewriting JWT metadata.
--
-- Every table carries id/created_at/updated_at/updated_by; updated_by is nullable
-- because seeded and anonymous-created rows have no authenticated author.

create table public.admins (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null unique references auth.users (id) on delete cascade,
    email citext not null unique,
    display_name text,
    is_active boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id)
);

comment on table public.admins is 'Authenticated users granted admin access. One row per auth.users account; checked by public.is_admin().';

create table public.settings (
    id uuid primary key default gen_random_uuid(),
    -- Singleton: exactly one live row, addressed by this fixed slug.
    slug text not null unique,
    -- Seed values required by Pass 2: site_name='Tharlam School', default_locale='en',
    -- supported_locales=['en','ne','bo'] (see supabase/seed.sql).
    site_name text not null default 'Tharlam School',
    default_locale public.locale not null default 'en',
    supported_locales public.locale[] not null default '{en,ne,bo}',
    -- Remaining columns map admin/src/lib/settings.ts SettingsData field-for-field:
    -- schoolAddress -> school_address, contactEmail -> contact_email,
    -- contactPhone -> contact_phone, academicYear -> academic_year,
    -- profilePhoto -> logo_url, adminFirstName/adminLastName/adminDesignation likewise.
    school_address text not null default '',
    contact_email text not null default '',
    contact_phone text not null default '',
    academic_year text not null default '',
    logo_url text not null default '',
    admin_first_name text not null default '',
    admin_last_name text not null default '',
    admin_designation text not null default '',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id)
);

comment on table public.settings is 'Singleton site settings (slug=''site-settings''), mapped from SettingsData in admin/src/lib/settings.ts.';

-- Media registry for uploaded files (images are stored as data URLs today; Passes>=3
-- move them to Storage buckets). `bucket`/`is_public` together encode the RLS matrix:
-- public-bucket media are anon-readable, private media are signed-URL/admin only.
create table public.media (
    id uuid primary key default gen_random_uuid(),
    kind public.media_kind not null,
    bucket text not null default 'public' check (bucket in ('public', 'private')),
    is_public boolean not null default true,
    storage_path text not null,
    file_name text not null default '',
    mime_type text not null default '',
    file_size_bytes bigint not null default 0 check (file_size_bytes >= 0),
    alt_text text not null default '',
    sort_order integer not null default 0,
    -- Soft delete: collections only (see 0005 header).
    deleted_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id),
    unique (bucket, storage_path)
);

create index media_kind_idx on public.media (kind);
create index media_deleted_at_idx on public.media (deleted_at) where deleted_at is not null;
