# Tharlam School — Public Website

React + Vite + TypeScript + Tailwind. Content is read from Supabase
(published rows only) and edited in the admin portal, which is served under
`/admin/` on the same domain.

## Pages

Home · About · Programs · Admission · Students & Districts · Gallery ·
Donate · Contact · Calendar · Posts (+ Privacy / Terms)

## Internationalization

English, Nepali, and Tibetan (`en` / `ne` / `bo`), switchable in the header.
Settings-page content is stored per language in Supabase; interface strings
live in `src/translations/`. The chosen language persists per browser.

## Forms

- **Contact** and **Admission** forms write to Supabase
  (`contact_messages`, `admission_applications`) with a hidden honeypot field
  for bot filtering; the admin is notified by email and can review submissions
  in the admin Inbox.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000 (proxies /admin to :3001)
npm run dev:local  # alternate port 5180 if 3000 is taken
```

Requires `frontend/.env.local` with `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY` (public values — see the root README), plus optional
`VITE_SENTRY_DSN` for error monitoring (unset = disabled).

The Contact and Admission forms additionally require
`VITE_RECAPTCHA_SITE_KEY` (the public reCAPTCHA v3 site key — never put the
reCAPTCHA *secret* key in any `VITE_*` variable; it lives only in the
`verify-recaptcha` Supabase Edge Function). Without it, form submissions
fail closed with a "Security check failed" error.

```bash
npm run typecheck   # tsc --noEmit
npm run build       # production build into dist/
```
