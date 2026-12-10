-- 0009_grants.sql -- table privileges. RLS (0008) is the authorization layer on
-- top of these grants: anon gets SELECT only, authenticated gets full DML and the
-- is_admin() policies in 0008 decide whether a write actually succeeds (a
-- non-admin authenticated INSERT therefore fails with an RLS violation).
-- admins gets a SELECT grant to anon/authenticated so anon SELECT returns 0 rows
-- under RLS instead of a permission error; audit_log gets no anon grant, so anon
-- SELECT on it fails with permission denied, per the Pass 2 matrix.

grant usage on schema public to anon, authenticated;

grant select on
    public.about_cta, public.about_guidance, public.about_hero, public.about_roots,
    public.about_what_we_do, public.about_who_we_are, public.admission_form, public.admission_hero,
    public.contact_hero, public.contact_info_form, public.donate_bank, public.donate_cta,
    public.donate_hero, public.donate_why, public.expenses, public.gallery,
    public.home_cta, public.home_foundation, public.home_graduates, public.home_hero,
    public.home_hero_text, public.home_intro, public.home_leadership, public.programs_academics,
    public.programs_grade_levels, public.programs_hero, public.students_districts, public.students_hero,
    public.posts, public.students, public.calendar_events, public.media,
    public.settings
    to anon;

grant select on public.admins to anon, authenticated;

grant select, insert, update, delete on
    public.about_cta, public.about_guidance, public.about_hero, public.about_roots,
    public.about_what_we_do, public.about_who_we_are, public.admission_form, public.admission_hero,
    public.contact_hero, public.contact_info_form, public.donate_bank, public.donate_cta,
    public.donate_hero, public.donate_why, public.expenses, public.gallery,
    public.home_cta, public.home_foundation, public.home_graduates, public.home_hero,
    public.home_hero_text, public.home_intro, public.home_leadership, public.programs_academics,
    public.programs_grade_levels, public.programs_hero, public.students_districts, public.students_hero,
    public.posts, public.students, public.calendar_events, public.media,
    public.settings
    to authenticated;

grant select on public.audit_log to authenticated;

grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.set_updated_at() to anon, authenticated;
grant execute on function public.audit_changes() to anon, authenticated;
