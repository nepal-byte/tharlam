-- 0001_extensions.sql
-- Extensions used by the schema:
--   pgcrypto : gen_random_uuid() for primary keys (built into PostgreSQL 13+ core,
--              but enabled explicitly here so the intent is recorded in migrations).
--   citext   : case-insensitive email uniqueness on public.admins (see 0003_core.sql).
-- No uuid-ossp/pg_trgm: nothing in the shared/ types needs them yet.

create extension if not exists pgcrypto;
create extension if not exists citext;
