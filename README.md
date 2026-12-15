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

## Supabase remote (cloud) — primary workflow

Docker (and CPU virtualization) is unavailable on the current dev machine, so the
hosted Supabase project is the primary target. The local commands above remain
reference only. The CLI used is the globally installed v2 (`npx supabase` resolves
to the same `2.122.1` in this repo).

1. Create a project at <https://supabase.com> and note its **project ref**
   (Project Settings → General) and the **database password** chosen at creation.
2. Create a personal access token (Account → Access Tokens), then in your terminal:

   ```powershell
   $env:SUPABASE_ACCESS_TOKEN = "sbp_..."   # never commit; never a VITE_* var
   $env:SUPABASE_DB_PASSWORD = "..."        # database password from step 1
   supabase link --project-ref <PROJECT_REF>
   supabase migration list --linked         # 0001–0009 should show as pending (local only)
   ```

3. Apply the schema (Pass 2 migrations) to the remote database:

   ```bash
   supabase db push        # or: npm run supabase:db:push
   ```

   `db push` applies `supabase/migrations/*` only — it does **not** run `seed.sql`.
   Apply the seed separately (idempotent via `ON CONFLICT`), e.g. with `psql`
   against the connection string from Project Settings → Database:

   ```bash
   psql "<DATABASE_URL>" -f supabase/seed.sql
   ```

   (or paste `supabase/seed.sql` into the Dashboard SQL Editor).

4. Put the real project keys in the git-ignored env files (placeholders are
   currently there): project URL + anon key (Project Settings → API) into
   `admin/.env.local` and `frontend/.env.local`, service-role key into root
   `.env.local` only.

Verified state (Pass 2.1): project linked, migrations `0001`–`0011` applied,
seed applied, anon + secret keys working against the remote project.
`supabase migration list --linked` remains the source of truth for which
migrations are applied remotely.

## One-time localStorage → Supabase data migration (Pass 5)

Editors still read `localStorage`; this pass only moves the existing browser
data into Supabase tables (see `admin/scripts/migrate-localstorage.mjs` header
for the full mapping). To export your current data:

1. Open the origin where the admin data actually lives — normally
   `http://localhost:3000` (frontend dev server proxying `/admin`). If you used
   `http://localhost:3001` directly, export there instead (localStorage is
   per-origin).
2. Press F12 → **Console**, paste the snippet from the script header, press
   Enter. It downloads `tharlam-localstorage-export.json`.
3. Save that file as `admin/scripts/localstorage-export.json` (un-edited), then
   from `admin/`:

   ```bash
   node scripts/migrate-localstorage.mjs                              # dry-run (read-only)
   node scripts/migrate-localstorage.mjs admin/scripts/localstorage-export.json --apply
   ```

   Dry-run prints the exact plan (singletons merged per locale en/ne/bo,
   settings, students, posts, events, images to upload). Re-running `--apply`
   is safe for singletons/settings/posts/students (upserts); events are
   deduped by title+date. Embedded base64 images are uploaded to the
   `public-images` bucket and replaced with public URLs.

## Image uploads (Cloudinary)

Admin image uploads go to Cloudinary via **unsigned upload** — no API secret
is ever in the browser. `admin/src/lib/image.ts` (`fileToDataUrl`, unchanged
signature for all existing editors) resizes/compresses via canvas, then POSTs
the blob to `https://api.cloudinary.com/v1_1/<cloud>/image/upload` with
`upload_preset` + `folder=tharlam-school`, and returns the response's
`secure_url` (`https://res.cloudinary.com/...`). Editors and `contentDb.ts`
only store that URL string in the database, so no other code changed.
Previously uploaded Supabase Storage URLs already in the DB keep working;
the Supabase buckets/policies (migration `0011`) are intentionally left in
place and simply no longer receive new uploads.

Required env vars — **public by design** (they are baked into the admin
bundle at build time; that is safe for an unsigned preset):

| Variable | Meaning |
| --- | --- |
| `VITE_CLOUDINARY_CLOUD_NAME` | Cloud name from Cloudinary Dashboard (home page / Settings → Account). This is the short account name in `res.cloudinary.com/<name>/…` URLs — **not** the API key or API secret. |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | Name of an unsigned upload preset (this project uses `tharlam`). |

`admin/src/lib/image.ts` fails fast at startup if either is missing or still
a placeholder, mirroring the Supabase env check.

Setup:

1. Cloudinary Dashboard → Settings → Upload → **Add upload preset**: name it
   `tharlam`, set signing mode to **Unsigned**, and — recommended — restrict
   it to the `tharlam-school` folder. Save.
2. Copy your **cloud name** (Dashboard home page; do not use the API
   key/secret from Settings → API Keys).
3. Locally, in the git-ignored `admin/.env.local`:

   ```bash
   VITE_CLOUDINARY_CLOUD_NAME=<your-cloud-name>
   VITE_CLOUDINARY_UPLOAD_PRESET=tharlam
   ```

4. In Vercel (Project Settings → Environment Variables), add the same two
   variables for Production (and Preview if used), then redeploy — like the
   Supabase vars below, they are baked in at build time.
5. Verify: log into `/admin/`, upload an image in any editor (e.g. Home Hero
   or a post), and confirm the saved value starts with
   `https://res.cloudinary.com/` and the image loads on the public site.

**Never** put the Cloudinary API secret (or the Supabase secret/service-role
key) in any `VITE_*` variable or in Vercel — unsigned upload needs no secret.

## Deployment (Vercel)

**Recommended: one Vercel project for the whole repo** (public site at `/`,
admin at `/admin/` — same shape as local dev, no domain/CORS changes needed).
The root `vercel.json` builds both apps and assembles `frontend/dist` with the
admin build copied to `frontend/dist/admin/`; rewrites serve the admin SPA
under `/admin/*` and fall back to the frontend SPA everywhere else. (Admin
uses hash routing, so only the `/admin/` entry + assets need handling;
frontend uses BrowserRouter and needs the catch-all fallback.)

Per-app `frontend/vercel.json` / `admin/vercel.json` also exist if you later
prefer two separate projects (separate domains): set each project’s root
directory to `frontend/` or `admin/` respectively. The admin standalone config
rewrites `/admin/assets/*` → `/assets/*` so the `/admin/` Vite base works on
its own domain too.

### Step-by-step (single project)

1. Push this repo to GitHub (if not already) and in Vercel choose
   **Add New → Project → Import** the repo.
2. Project settings: leave **Root Directory** at the repo root, Framework
   Preset **Other**. Build/install/output come from the root `vercel.json`
   (`npm --prefix frontend|admin install`, both `run build`s, output
   `frontend/dist`) — do not override them.
3. Node version: set to **20.x** (Project Settings → General → Node.js
   Version; `.nvmrc` files pin 20 as well).
4. Environment variables (Production — and Preview if you use preview deploys):
   - `VITE_SUPABASE_URL` — project URL from Supabase Dashboard →
     Project Settings → API (e.g. `https://<ref>.supabase.co`)
   - `VITE_SUPABASE_ANON_KEY` — the publishable/anon key from the same page
   - `VITE_CLOUDINARY_CLOUD_NAME` — Cloudinary cloud name (see
     "Image uploads (Cloudinary)" above)
   - `VITE_CLOUDINARY_UPLOAD_PRESET` — unsigned Cloudinary preset (`tharlam`)

   These are baked in at build time: changing them requires a redeploy.
   **Never** add the secret/service-role key to Vercel — it stays in the
   local root `.env.local` for scripts only.
5. In Supabase Dashboard → Authentication → URL Configuration, set
   **Site URL** to your production domain and add redirect URL
   `https://<domain>/admin/login` (password-reset emails link there).
6. Deploy. Verify: `/` loads, hard-refresh on `/about` and `/posts/<slug>`
   (SPA fallback), `/admin/` loads and login works with the seeded admin,
   a test contact/admission submission lands in `contact_messages` /
   `admission_applications`.

Local production check before deploying: `npm run build` in both `frontend/`
and `admin/` must pass (as does `npm run typecheck` in each).

## Form email notifications (Edge Function, Pass 10)

`supabase/functions/form-notifications` emails the admin (via Resend) whenever
a row is inserted into `contact_messages` or `admission_applications`. The
trigger is a pg_net database webhook (`supabase/migrations/0013_form_webhooks.sql`)
that POSTs the new row with a shared secret; it is a safe no-op until the
Vault secrets below exist.

One-time setup:

1. Create a Resend account/API key (resend.com → API Keys). For sending to
   arbitrary inboxes, verify your domain in Resend and set the from-address
   accordingly; the default `onboarding@resend.dev` only delivers to the
   Resend account owner.
2. Set Edge Function secrets (Supabase Dashboard → Edge Functions → Secrets,
   or locally with the CLI already linked):
   ```bash
   supabase secrets set RESEND_API_KEY=re_... \
     ADMIN_NOTIFICATION_EMAIL=you@example.com \
     WEBHOOK_SECRET=<random-32+chars> \
     FORM_FROM_EMAIL="Tharlam School <form@yourdomain.tld>"   # optional
   ```
   `WEBHOOK_SECRET` must match the Vault secret in step 4 — this is what
   proves a call really came from the database (the publishable key alone is
   public).
3. Deploy the function from the repo root:
   ```bash
   supabase functions deploy form-notifications
   ```
4. Store the webhook target in Vault (Supabase Dashboard → SQL Editor):
   ```sql
   select vault.create_secret('https://<ref>.supabase.co/functions/v1/form-notifications', 'form_notifications_url', 'Edge Function URL');
   select vault.create_secret('<publishable/anon key>', 'form_webhook_bearer', 'Gateway JWT for form-notifications');
   select vault.create_secret('<same random secret as WEBHOOK_SECRET>', 'form_webhook_secret', 'Shared webhook secret');
   ```
5. Apply the webhook migration: `supabase db push` (enables pg_net + triggers).
6. Test: submit the contact form on the live site. Expect the email within a
   few seconds. Check delivery in Resend’s dashboard; check function errors
   in Supabase Dashboard → Edge Functions → Logs, and webhook attempts in
   the `net._http_response` table (pg_net queue). Submissions are never
   blocked by email failures — the trigger is fire-and-forget.
