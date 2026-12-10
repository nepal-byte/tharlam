-- 0007_updated_at.sql -- set_updated_at() trigger function, attached to every
-- table that has updated_at (all 35 tables, including audit_log).
-- The function also stamps updated_by from auth.uid() when a user is authenticated
-- (leaving it untouched for seed/service writes where auth.uid() is null), so the
-- audit columns never need to be set by application code. It uses clock_timestamp()
-- instead of now() so updated_at still strictly increases for consecutive UPDATEs
-- inside a single transaction (now() is constant per transaction).
-- SECURITY DEFINER (with locked-down search_path) so stamping updated_by via
-- auth.uid() never depends on the writing role's privileges on the auth schema;
-- the function only assigns fields on NEW and reads no tables itself.

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    new.updated_at = clock_timestamp();
    if auth.uid() is not null then
        new.updated_by = auth.uid();
    end if;
    return new;
end;
$$;

do $$
declare
    t text;
    targets text[] := array[
        'admins', 'settings', 'media', 'about_cta',
        'about_guidance', 'about_hero', 'about_roots', 'about_what_we_do',
        'about_who_we_are', 'admission_form', 'admission_hero', 'contact_hero',
        'contact_info_form', 'donate_bank', 'donate_cta', 'donate_hero',
        'donate_why', 'expenses', 'gallery', 'home_cta',
        'home_foundation', 'home_graduates', 'home_hero', 'home_hero_text',
        'home_intro', 'home_leadership', 'programs_academics', 'programs_grade_levels',
        'programs_hero', 'students_districts', 'students_hero', 'posts',
        'students', 'calendar_events', 'audit_log'
    ];
begin
    foreach t in array targets loop
        execute format(
            'create trigger %I before update on public.%I '
            'for each row execute function public.set_updated_at()',
            'trg_set_updated_at_' || t, t
        );
    end loop;
end;
$$;
