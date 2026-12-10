-- 0006_audit.sql -- audit_log table + trigger function, attached to every
-- content/collection table (all tables except audit_log itself).
--
-- The trigger function is SECURITY DEFINER: a plain invoker-rights function would
-- fail its INSERT into audit_log under RLS (audit_log grants admins SELECT only,
-- see 0008/0009), which would roll back the admin's original write. Running as the
-- function owner bypasses that, while audit_log still has no anon INSERT/SELECT
-- path. changed_by records auth.uid() of the writer (null for seed/service writes).

create table public.audit_log (
    id uuid primary key default gen_random_uuid(),
    table_name text not null,
    row_id uuid,
    action text not null check (action in ('INSERT', 'UPDATE', 'DELETE')),
    changed_by uuid references auth.users (id),
    changed_at timestamptz not null default now(),
    old_values jsonb,
    new_values jsonb,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users (id)
);

create index audit_log_table_row_idx on public.audit_log (table_name, row_id);
create index audit_log_changed_at_idx on public.audit_log (changed_at desc);

comment on table public.audit_log is 'Append-only audit trail written by the audit_changes() trigger. No UPDATE/DELETE policies exist for it.';

create or replace function public.audit_changes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    if tg_table_name = 'audit_log' then
        return coalesce(new, old);
    end if;

    insert into public.audit_log (table_name, row_id, action, changed_by, changed_at, old_values, new_values, updated_by)
    values (
        tg_table_name,
        coalesce(new.id, old.id),
        tg_op,
        auth.uid(),
        now(),
        case when tg_op = 'INSERT' then null else row_to_json(old.*)::jsonb end,
        case when tg_op = 'DELETE' then null else row_to_json(new.*)::jsonb end,
        auth.uid()
    );
    return coalesce(new, old);
end;
$$;

-- Attach to every content + collection table (settings/admins/media included).
do $$
declare
    t text;
    targets text[] := array[
        'admins', 'settings', 'media',
        'about_cta', 'about_guidance', 'about_hero', 'about_roots', 'about_what_we_do',
        'about_who_we_are', 'admission_form', 'admission_hero', 'contact_hero',
        'contact_info_form', 'donate_bank', 'donate_cta', 'donate_hero', 'donate_why',
        'expenses', 'gallery', 'home_cta', 'home_foundation', 'home_graduates',
        'home_hero', 'home_hero_text', 'home_intro', 'home_leadership',
        'programs_academics', 'programs_grade_levels', 'programs_hero',
        'students_districts', 'students_hero',
        'posts', 'students', 'calendar_events'
    ];
begin
    foreach t in array targets loop
        execute format(
            'create trigger %I after insert or update or delete on public.%I '
            'for each row execute function public.audit_changes()',
            'trg_audit_' || t, t
        );
    end loop;
end;
$$;
