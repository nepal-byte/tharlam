# Tharlam Manjushree School — Public Website

React + TypeScript + Vite + Tailwind website. Content and news/events come from
the shared browser `localStorage` used by the admin dashboard, so both apps must
run on the same origin while developing.

## Run locally

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000 and proxies `/admin` to the admin app on
port 3001. Open the admin at http://localhost:3000/admin/ so both apps share the
same `localStorage` origin.

If port 3000 is already in use, run the site on port 5180 instead:

```bash
npm run dev:local
```

Then open the admin at http://127.0.0.1:5180/admin/.

## Checks

```bash
npm run typecheck
npm run build
```
