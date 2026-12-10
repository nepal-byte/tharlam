// Keys shared by the admin dashboard and the public site. Both apps run on the
// same origin (the frontend dev server proxies /admin), so keeping these values
// in one place prevents the two apps from reading different localStorage keys.

export const STORAGE_KEYS = {
  STUDENTS: 'tms_students',
  POSTS: 'tms_posts',
  EVENTS: 'tms_events',
  DRAFT: 'tms_post_draft',
  THEME: 'tailadmin-theme',
} as const;

export const DATA_EVENT = 'tms:data-changed';
