// Read-only helpers for data owned by the admin dashboard. Writes happen in
// admin/src/lib/storage.ts so both apps can never disagree about storage keys.
import { STORAGE_KEYS, DATA_EVENT } from '../../../shared/storageKeys';
import { SEED_EVENTS, SEED_POSTS } from '../../../shared/schoolData';

const EVENTS_KEY = STORAGE_KEYS.EVENTS;
const POSTS_KEY = STORAGE_KEYS.POSTS;

export const CONTENT_UPDATED_EVENT = DATA_EVENT;

export function subscribeToDataChanges(callback) {
  window.addEventListener(CONTENT_UPDATED_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(CONTENT_UPDATED_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function readArray(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return clone(fallback);
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : clone(fallback);
  } catch {
    return clone(fallback);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Calendar Events (Used by CalendarPage.jsx)
// ─────────────────────────────────────────────────────────────────────────────
export function getEvents() {
  return readArray(EVENTS_KEY, SEED_EVENTS);
}

// ─────────────────────────────────────────────────────────────────────────────
// Posts (Used by PostsPage.jsx and SinglePostPage.jsx)
// ─────────────────────────────────────────────────────────────────────────────
export function getPosts() {
  return readArray(POSTS_KEY, SEED_POSTS);
}

export function getPostById(id) {
  const posts = getPosts();
  return posts.find((post) => String(post.id) === String(id));
}

export function getCategories() {
  const posts = getPosts();
  const uniqueCategories = new Set(posts.map((p) => p.category).filter(Boolean));
  return ['All', ...Array.from(uniqueCategories)];
}