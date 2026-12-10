# Tharlam Manjushree School — Admin Dashboard

A fully working school-admin dashboard built with React, TypeScript, Vite and Tailwind CSS.
There is **no backend** — all data is stored in the browser's `localStorage`, so every page is
interactive and changes persist across refreshes.

> **Important:** website content (Home Intro / Home Foundation) is shared with the public site
> through browser `localStorage`. `localStorage` is scoped to a **site origin**, so open the admin
> at `http://localhost:3000/admin/` (through the frontend dev server), not at `http://localhost:3001`.
> In production, host the admin under the same domain as the site (for example `yoursite.com/admin/`).
> Otherwise edits saved in one origin will not appear in the other.

## Demo login

| Field    | Value                    |
| -------- | ------------------------ |
| Email    | `admin@tharlammj.edu.np` |
| Password | `admin123`               |

Use **Fill demo credentials** on the login screen. You can change the password from
Settings → Account & Security, or reset it with the “Forgot password?” link on the login screen.

## Run locally

```bash
npm install
npm run dev
```

Start the frontend dev server as well, then open the admin at http://localhost:3000/admin/
(the frontend server proxies `/admin` to this app on port 3001). This keeps the admin and the
public website on the same origin so saved content is visible on the site. If port 3000 is
already in use, start the frontend with `npm run dev:local` and open
http://127.0.0.1:5180/admin/ instead.

```bash
npm run typecheck   # TypeScript check
npm run build       # production build into dist/
```

## What works

- **Authentication** — local login, remember-me session, logout, password change and reset.
- **Dashboard** — live counts, enrollment chart derived from student records with class-group
  filters, latest posts and upcoming events (all clickable).
- **Students** — add/edit/delete students with validation, search and class/section filters,
  CSV export of the filtered list, and printable student report.
- **Create Post** — real rich-text editor (bold, italic, underline, headings, lists, quotes,
  links, alignment, inline images), real image upload, live preview, publish, save draft and
  automatic draft recovery after a refresh.
- **Manage Content** — search/filter, list and grid views, view tracking, edit and delete posts.
- **Calendar** — month navigation, add/edit/delete events, event list for a selected date and
  upcoming events.
- **Settings** — school and administrator profile, logo upload, save/cancel with unsaved-change
  tracking, password management and a demo-data reset.
- **Global search** — searches students, posts and events and filters the destination page.
- **Extras** — light/dark theme (persisted), responsive sidebar, 404 page and a seeded demo
  dataset that is generated relative to today's date.

## Resetting data

Settings → Danger Zone → **Reset Sample Data** restores the original students, posts and events.
Clearing the browser's site data also resets everything.
