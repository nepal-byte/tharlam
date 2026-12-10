-- 0008_rls.sql -- Row Level Security: enabled on every table, plus the full
-- policy matrix from Pass 2. RLS is ENABLED (not merely policies present) and
-- the default posture with no matching policy is deny, which gives audit_log and
-- admins their "none" anon behaviour: anon SELECT on admins still gets a GRANT
-- (0009) so it returns 0 rows instead of an error, while audit_log has no anon
-- GRANT at all so anon SELECT fails with permission denied.
--
-- Admin check: public.is_admin() reads the admins table (see 0003 header for the
-- gating decision). It is SECURITY DEFINER so policy checks on admins itself do
-- not recurse through RLS when evaluating the own-row policy.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
    select exists (
        select 1 from public.admins
        where user_id = auth.uid() and is_active
    );
$$;

-- Enable RLS on every table.
alter table public.admins enable row level security;
alter table public.settings enable row level security;
alter table public.media enable row level security;
alter table public.about_cta enable row level security;
alter table public.about_guidance enable row level security;
alter table public.about_hero enable row level security;
alter table public.about_roots enable row level security;
alter table public.about_what_we_do enable row level security;
alter table public.about_who_we_are enable row level security;
alter table public.admission_form enable row level security;
alter table public.admission_hero enable row level security;
alter table public.contact_hero enable row level security;
alter table public.contact_info_form enable row level security;
alter table public.donate_bank enable row level security;
alter table public.donate_cta enable row level security;
alter table public.donate_hero enable row level security;
alter table public.donate_why enable row level security;
alter table public.expenses enable row level security;
alter table public.gallery enable row level security;
alter table public.home_cta enable row level security;
alter table public.home_foundation enable row level security;
alter table public.home_graduates enable row level security;
alter table public.home_hero enable row level security;
alter table public.home_hero_text enable row level security;
alter table public.home_intro enable row level security;
alter table public.home_leadership enable row level security;
alter table public.programs_academics enable row level security;
alter table public.programs_grade_levels enable row level security;
alter table public.programs_hero enable row level security;
alter table public.students_districts enable row level security;
alter table public.students_hero enable row level security;
alter table public.posts enable row level security;
alter table public.students enable row level security;
alter table public.calendar_events enable row level security;
alter table public.audit_log enable row level security;

-- Content singletons: anon reads published rows only; admins have full access.
create policy about_cta_anon_select on public.about_cta
    for select to anon
    using (status = 'published');
create policy about_cta_admin_all on public.about_cta
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy about_guidance_anon_select on public.about_guidance
    for select to anon
    using (status = 'published');
create policy about_guidance_admin_all on public.about_guidance
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy about_hero_anon_select on public.about_hero
    for select to anon
    using (status = 'published');
create policy about_hero_admin_all on public.about_hero
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy about_roots_anon_select on public.about_roots
    for select to anon
    using (status = 'published');
create policy about_roots_admin_all on public.about_roots
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy about_what_we_do_anon_select on public.about_what_we_do
    for select to anon
    using (status = 'published');
create policy about_what_we_do_admin_all on public.about_what_we_do
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy about_who_we_are_anon_select on public.about_who_we_are
    for select to anon
    using (status = 'published');
create policy about_who_we_are_admin_all on public.about_who_we_are
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy admission_form_anon_select on public.admission_form
    for select to anon
    using (status = 'published');
create policy admission_form_admin_all on public.admission_form
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy admission_hero_anon_select on public.admission_hero
    for select to anon
    using (status = 'published');
create policy admission_hero_admin_all on public.admission_hero
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy contact_hero_anon_select on public.contact_hero
    for select to anon
    using (status = 'published');
create policy contact_hero_admin_all on public.contact_hero
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy contact_info_form_anon_select on public.contact_info_form
    for select to anon
    using (status = 'published');
create policy contact_info_form_admin_all on public.contact_info_form
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy donate_bank_anon_select on public.donate_bank
    for select to anon
    using (status = 'published');
create policy donate_bank_admin_all on public.donate_bank
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy donate_cta_anon_select on public.donate_cta
    for select to anon
    using (status = 'published');
create policy donate_cta_admin_all on public.donate_cta
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy donate_hero_anon_select on public.donate_hero
    for select to anon
    using (status = 'published');
create policy donate_hero_admin_all on public.donate_hero
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy donate_why_anon_select on public.donate_why
    for select to anon
    using (status = 'published');
create policy donate_why_admin_all on public.donate_why
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy expenses_anon_select on public.expenses
    for select to anon
    using (status = 'published');
create policy expenses_admin_all on public.expenses
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy gallery_anon_select on public.gallery
    for select to anon
    using (status = 'published');
create policy gallery_admin_all on public.gallery
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy home_cta_anon_select on public.home_cta
    for select to anon
    using (status = 'published');
create policy home_cta_admin_all on public.home_cta
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy home_foundation_anon_select on public.home_foundation
    for select to anon
    using (status = 'published');
create policy home_foundation_admin_all on public.home_foundation
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy home_graduates_anon_select on public.home_graduates
    for select to anon
    using (status = 'published');
create policy home_graduates_admin_all on public.home_graduates
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy home_hero_anon_select on public.home_hero
    for select to anon
    using (status = 'published');
create policy home_hero_admin_all on public.home_hero
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy home_hero_text_anon_select on public.home_hero_text
    for select to anon
    using (status = 'published');
create policy home_hero_text_admin_all on public.home_hero_text
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy home_intro_anon_select on public.home_intro
    for select to anon
    using (status = 'published');
create policy home_intro_admin_all on public.home_intro
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy home_leadership_anon_select on public.home_leadership
    for select to anon
    using (status = 'published');
create policy home_leadership_admin_all on public.home_leadership
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy programs_academics_anon_select on public.programs_academics
    for select to anon
    using (status = 'published');
create policy programs_academics_admin_all on public.programs_academics
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy programs_grade_levels_anon_select on public.programs_grade_levels
    for select to anon
    using (status = 'published');
create policy programs_grade_levels_admin_all on public.programs_grade_levels
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy programs_hero_anon_select on public.programs_hero
    for select to anon
    using (status = 'published');
create policy programs_hero_admin_all on public.programs_hero
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy students_districts_anon_select on public.students_districts
    for select to anon
    using (status = 'published');
create policy students_districts_admin_all on public.students_districts
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy students_hero_anon_select on public.students_hero
    for select to anon
    using (status = 'published');
create policy students_hero_admin_all on public.students_hero
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());

-- Collections: anon reads published, non-soft-deleted rows only; admins full access.
create policy posts_anon_select on public.posts
    for select to anon
    using (status = 'published' and deleted_at is null);
create policy posts_admin_all on public.posts
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy students_anon_select on public.students
    for select to anon
    using (status = 'published' and deleted_at is null);
create policy students_admin_all on public.students
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());
create policy calendar_events_anon_select on public.calendar_events
    for select to anon
    using (status = 'published' and deleted_at is null);
create policy calendar_events_admin_all on public.calendar_events
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());

-- Media: anon reads public-bucket public media only (private media are reachable
-- by admins, or by signed URL via the service role -- never by anon table access);
-- admins have full access.
create policy media_anon_select on public.media
    for select to anon
    using (bucket = 'public' and is_public and deleted_at is null);
create policy media_admin_all on public.media
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());

-- Settings: anon may read the (single, non-sensitive) settings row; admins full access.
create policy settings_anon_select on public.settings
    for select to anon
    using (true);
create policy settings_admin_all on public.settings
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());

-- Audit log: no anon access at all (no policy + no GRANT in 0009); admins SELECT only.
-- Writes happen exclusively through the SECURITY DEFINER audit trigger (0006).
create policy audit_log_admin_select on public.audit_log
    for select to authenticated
    using (public.is_admin());

-- Admins: no anon access (no policy); an authenticated user may SELECT only their
-- own admins row. Creating/revoking admins is done by the service role / SQL (Pass 3).
create policy admins_select_own_row on public.admins
    for select to authenticated
    using (user_id = auth.uid());
