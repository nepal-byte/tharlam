-- 0012_form_submissions.sql (Pass 8)
-- Public form submissions, replacing the old localStorage lists
-- (tharlam-messages / tharlam-applications in the visitor's browser).
--   contact_messages       <- frontend Contact form (name/email/subject/message)
--   admission_applications <- frontend Admission form (student/age/grade/parent/contact)
-- Access model: anon may INSERT only (no SELECT policy, so submissions cannot
-- be read back or enumerated with the publishable key); authenticated admins
-- (public.is_admin()) have full access for a future inbox UI. The secret key
-- bypasses RLS server-side as usual. Every-table conventions from Pass 2
-- apply (uuid id, timestamps, nullable updated_by); these are collections, so
-- no slug and no soft-delete column (submissions are reviewed, not published).

create table public.contact_messages (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    email text not null,
    subject text not null default '',
    message text not null,
    locale public.locale not null default 'en',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id)
);

create index contact_messages_created_at_idx on public.contact_messages (created_at desc);

create table public.admission_applications (
    id uuid primary key default gen_random_uuid(),
    student_name text not null,
    age text not null default '',
    grade text not null default '',
    parent_name text not null default '',
    email text not null,
    phone text not null default '',
    locale public.locale not null default 'en',
    status text not null default 'new' check (status in ('new', 'reviewed', 'accepted', 'rejected')),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id)
);

create index admission_applications_created_at_idx on public.admission_applications (created_at desc);
create index admission_applications_status_idx on public.admission_applications (status);

alter table public.contact_messages enable row level security;
alter table public.admission_applications enable row level security;

-- Anon: insert-only (form submission). No select policy exists for anon.
create policy contact_messages_anon_insert on public.contact_messages
    for insert to anon
    with check (true);
create policy admission_applications_anon_insert on public.admission_applications
    for insert to anon
    with check (true);

-- Admins: full access (future inbox management).
create policy contact_messages_admin_all on public.contact_messages
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy admission_applications_admin_all on public.admission_applications
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());

grant insert on public.contact_messages, public.admission_applications to anon;
grant select, insert, update, delete on public.contact_messages, public.admission_applications
    to authenticated, service_role;
