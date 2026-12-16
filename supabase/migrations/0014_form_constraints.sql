-- 0014_form_constraints.sql (Batch B: Security Hardening)
-- Sanity constraints on the public form tables (0012). Anon INSERT is allowed
-- (with check (true)), so the database itself must reject obviously invalid
-- submissions even when the frontend is bypassed:
--   contact_messages:        email contains '@', email non-empty,
--                            name <= 200 chars, message <= 5000 chars
--   admission_applications:  email contains '@', email non-empty,
--                            student_name <= 200 chars, phone <= 30 chars
-- Added NOT VALID then VALIDATEd so the migration is safe to run against a
-- database that already holds rows: VALIDATE fails loudly if an existing
-- row violates a constraint instead of silently blocking the push midway.
-- (Existing rows were verified compliant before this migration was written.)

alter table public.contact_messages
    add constraint contact_messages_email_at
    check (email like '%@%') not valid;
alter table public.contact_messages
    add constraint contact_messages_email_not_empty
    check (length(email) > 0) not valid;
alter table public.contact_messages
    add constraint contact_messages_name_length
    check (length(name) <= 200) not valid;
alter table public.contact_messages
    add constraint contact_messages_message_length
    check (length(message) <= 5000) not valid;

alter table public.admission_applications
    add constraint admission_applications_email_at
    check (email like '%@%') not valid;
alter table public.admission_applications
    add constraint admission_applications_email_not_empty
    check (length(email) > 0) not valid;
alter table public.admission_applications
    add constraint admission_applications_student_name_length
    check (length(student_name) <= 200) not valid;
alter table public.admission_applications
    add constraint admission_applications_phone_length
    check (length(phone) <= 30) not valid;

alter table public.contact_messages validate constraint contact_messages_email_at;
alter table public.contact_messages validate constraint contact_messages_email_not_empty;
alter table public.contact_messages validate constraint contact_messages_name_length;
alter table public.contact_messages validate constraint contact_messages_message_length;

alter table public.admission_applications validate constraint admission_applications_email_at;
alter table public.admission_applications validate constraint admission_applications_email_not_empty;
alter table public.admission_applications validate constraint admission_applications_student_name_length;
alter table public.admission_applications validate constraint admission_applications_phone_length;
