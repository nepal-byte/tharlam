-- 0013_form_webhooks.sql (Pass 10)
-- Database webhook: on INSERT into either public form table, POST the new row
-- to the form-notifications Edge Function via pg_net (async, fire-and-forget;
-- failures land in net._http_response and never block the form submission).
--
-- Secrets live in Supabase Vault (Dashboard → Project Settings → Vault, or
-- SQL Editor as postgres). Create them BEFORE relying on notifications
-- (the trigger is a safe no-op while they are missing):
--   select vault.create_secret('https://<ref>.supabase.co/functions/v1/form-notifications', 'form_notifications_url', 'Edge Function URL');
--   select vault.create_secret('<publishable/anon key>', 'form_webhook_bearer', 'Gateway JWT for form-notifications');
--   select vault.create_secret('<random secret>', 'form_webhook_secret', 'Must match Edge Function WEBHOOK_SECRET');
-- The bearer is a publishable (anon) key because the gateway only uses it to
-- identify the caller role; the real proof of origin is x-webhook-secret,
-- which only the database trigger (Vault) and the function (env) know.

create extension if not exists pg_net;

create or replace function public.notify_form_submission()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_url text;
    v_key text;
    v_secret text;
begin
    select decrypted_secret into v_url from vault.decrypted_secrets where name = 'form_notifications_url';
    select decrypted_secret into v_key from vault.decrypted_secrets where name = 'form_webhook_bearer';
    select decrypted_secret into v_secret from vault.decrypted_secrets where name = 'form_webhook_secret';

    if v_url is null or v_key is null or v_secret is null then
        raise notice 'form-notifications webhook not configured (vault secrets form_notifications_url/form_webhook_bearer/form_webhook_secret missing); skipping %', tg_table_name;
        return new;
    end if;

    perform net.http_post(
        url := v_url,
        headers := jsonb_build_object(
            'Content-Type', 'application/json',
            'Authorization', 'Bearer ' || v_key,
            'x-webhook-secret', v_secret
        ),
        body := jsonb_build_object('table', tg_table_name, 'record', row_to_json(new)),
        timeout_milliseconds := 5000
    );
    return new;
end;
$$;

drop trigger if exists trg_notify_contact_message_insert on public.contact_messages;
create trigger trg_notify_contact_message_insert
    after insert on public.contact_messages
    for each row execute function public.notify_form_submission();

drop trigger if exists trg_notify_admission_application_insert on public.admission_applications;
create trigger trg_notify_admission_application_insert
    after insert on public.admission_applications
    for each row execute function public.notify_form_submission();
