# Tharlam School — Admin Portal

React + Vite + TypeScript CMS for the school website. Content lives in
Supabase; images upload to Cloudinary.

## Features

- **Dashboard** — counts, enrollment chart, latest posts/events
- **Students** — add/edit/delete students, filters, CSV export, printable report
- **Create Post / Posts** — rich-text editor with draft autosave, image upload,
  publish/draft/archive, view tracking
- **Manage Content** — edit every section of the public site (home, about,
  programs, students, donate, admission, contact, gallery) in en/ne/bo
- **Calendar** — add/edit/delete school events
- **Inbox** — contact-form messages and admission applications, with status
  tracking (new / reviewed / accepted / rejected) and unread badge in the sidebar
- **Settings** — school profile, logo, and admin account security

## Authentication

Supabase Auth (email/password). Public sign-ups are disabled in the Supabase
Dashboard; access additionally requires an active row in `public.admins`
(`RequireAuth` checks the session **and** the admins table, and signs out
non-admins). Password change and email reset are on the Settings / login pages.

## Run locally

```bash
npm install
npm run dev    # http://localhost:3001 — open via the frontend at :3000/admin/
```

Requires `admin/.env.local` with `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`,
`VITE_CLOUDINARY_CLOUD_NAME`, and `VITE_CLOUDINARY_UPLOAD_PRESET` (public
values), plus optional `VITE_SENTRY_DSN` for error monitoring (unset = disabled)
values — see the root README). Start the frontend dev server too so `/admin/`
is reachable on the same origin.

```bash
npm run typecheck   # tsc --noEmit
npm run build       # production build into dist/
```
