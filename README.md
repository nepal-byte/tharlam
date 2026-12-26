# Tharlam Manjushree Community School

Monorepo for the school website and its admin panel.

- `frontend/` — public website (React + Vite + TypeScript)
- `admin/` — admin portal / CMS (React + Vite + TypeScript), served at `/admin/`
- `shared/` — shared defaults, types and utilities used by both apps
- `supabase/` — database migrations, seed, and the `form-notifications` Edge Function

**Stack:** Supabase (Postgres + Auth + Storage) · Cloudinary (image uploads) · Resend (form email notifications) · Vercel (hosting)

## Layout & data flow

The public site reads published content from Supabase; the admin edits the same
tables while signed in (row-level security: anon can read published rows and
submit forms, only rows in `public.admins` can write). Image uploads go to
Cloudinary via unsigned upload and the returned `secure_url` is stored in the
database. Contact and admission submissions are emailed to the admin via the
`form-notifications` Edge Function (Resend) and also listed in the admin Inbox.

## Environment variables

Public values baked into the apps at build time (safe to expose):

| Variable | Used by | Meaning |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | both | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | both | Supabase publishable/anon key |
| `VITE_CLOUDINARY_CLOUD_NAME` | admin | Cloudinary cloud name |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | admin | Cloudinary unsigned upload preset |
| `VITE_SENTRY_DSN` | both | Optional: Sentry DSN for error monitoring. If unset, Sentry is disabled and the apps run normally (local dev needs no DSN) |

Never commit secrets. The Supabase secret/service-role key and the Cloudinary
API secret stay out of the apps entirely (local root `.env.local` for scripts
only; Edge Function secrets in the Supabase Dashboard).

## Local development

Requires Node 20+ (`.nvmrc` pins 20). Copy `VITE_SUPABASE_URL` /
`VITE_SUPABASE_ANON_KEY` (+ the Cloudinary pair for the admin) into
`frontend/.env.local` and `admin/.env.local` (git-ignored), then:

```bash
npm --prefix frontend install   # once
npm --prefix frontend run dev   # http://localhost:3000  (proxies /admin)
npm --prefix admin run dev      # http://localhost:3001  (open via :3000/admin/)
```

```bash
npm --prefix frontend run typecheck && npm --prefix frontend run build
npm --prefix admin run typecheck    && npm --prefix admin run build
```

## Database (Supabase)

Migrations live in `supabase/migrations/` (`0001`–`0014`) and are the source of
truth for schema + RLS. The hosted project is the primary target:

```bash
$env:SUPABASE_ACCESS_TOKEN = "sbp_..."   # never commit
$env:SUPABASE_DB_PASSWORD  = "..."
supabase link --project-ref <PROJECT_REF>
supabase migration list --linked           # source of truth for what's applied
supabase db push                           # apply pending migrations (does NOT run seed)
```

`supabase/seed.sql` is applied separately (Dashboard SQL Editor or `psql`) and
is idempotent.

## Deployment (Vercel)

One Vercel project for the whole repo (root `vercel.json`): builds both apps
and serves the admin under `/admin/` on the same domain as the site.

1. Import the repo; leave Root Directory at the repo root, Framework "Other".
2. Set Node.js version to **20.x**.
3. Add the `VITE_*` variables above (Production, and Preview if used) —
   they are baked in at build time, so changing them requires a redeploy.
4. In Supabase → Authentication → URL Configuration, set Site URL to your
   domain and add `https://<domain>/admin/login` as a redirect URL.
5. Deploy and verify: `/`, a hard refresh on `/about`, `/admin/` login,
   and a test contact/admission submission (should appear in the admin Inbox).

The Edge Function (`supabase/functions/form-notifications`) is deployed
separately with `supabase functions deploy form-notifications`; its secrets
(`RESEND_API_KEY`, `ADMIN_NOTIFICATION_EMAIL`, `WEBHOOK_SECRET`) live in
Supabase → Edge Functions → Secrets.
