# Tharlam School

Monorepo: `admin/` (React + Vite + TS CMS), `frontend/` (React + Vite + TS public site), `shared/` (shared TS types/data), `supabase/` (Supabase local dev).

## Supabase local dev

Pass 1 only wires up infrastructure. No schema, auth, or data-access changes yet — both apps still read/write `localStorage`.

- Required Supabase CLI version: **2.x** (tested with `2.122.1`). CLI v3 switched to `config.jsonc`; this repo uses the v2 `supabase/config.toml` default, so install v2:

  ```bash
  npm install -g supabase@2
  supabase --version
  ```

- A running local stack also requires Docker.
- Env vars (placeholders only in local, git-ignored `.env.local` files):
  - `admin/.env.local` and `frontend/.env.local`: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
  - root `.env.local` (scripts only, never a `VITE_*` var): `SUPABASE_SERVICE_ROLE_KEY`
- Root npm scripts:

  ```bash
  npm run supabase:start    # supabase start
  npm run supabase:stop     # supabase stop
  npm run supabase:status   # supabase status
  npm run supabase:db:push  # supabase db push
  ```

`admin/src/lib/supabase.ts` and `frontend/src/lib/supabase.ts` create a client from those env vars but are not imported anywhere yet.
