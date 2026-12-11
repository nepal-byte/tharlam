-- 0010_service_role_grants.sql (Pass 2.1 reconciliation)
-- Gap found by verifying the pushed Pass 2 schema against the remote project:
-- PostgREST returned 42501 "permission denied for table ..." for the service_role
-- (secret) key on every table. 0009_grants.sql granted privileges to anon and
-- authenticated only. service_role bypasses RLS but still needs table GRANTs
-- (grants are checked before RLS), so server-side/secret-key access failed.
-- This migration adds those grants; policies in 0008 are unchanged (service_role
-- bypasses them by design). Apply with `supabase db push`.

grant select, insert, update, delete on
    public.admins, public.settings, public.media, public.about_cta,
    public.about_guidance, public.about_hero, public.about_roots, public.about_what_we_do,
    public.about_who_we_are, public.admission_form, public.admission_hero, public.contact_hero,
    public.contact_info_form, public.donate_bank, public.donate_cta, public.donate_hero,
    public.donate_why, public.expenses, public.gallery, public.home_cta,
    public.home_foundation, public.home_graduates, public.home_hero, public.home_hero_text,
    public.home_intro, public.home_leadership, public.programs_academics, public.programs_grade_levels,
    public.programs_hero, public.students_districts, public.students_hero, public.posts,
    public.students, public.calendar_events, public.audit_log
    to service_role;

grant execute on function public.is_admin() to service_role;
grant execute on function public.set_updated_at() to service_role;
grant execute on function public.audit_changes() to service_role;

-- Future tables created in public should get service_role access by default.
alter default privileges in schema public
    grant select, insert, update, delete on tables to service_role;
