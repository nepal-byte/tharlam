// LocalStorage utility for making the app functional without a backend
import { STORAGE_KEYS, DATA_EVENT } from '../../../shared/storageKeys';
import { sanitizeHtml } from '../../../shared/sanitize';

const ARRAY_KEYS = new Set<string>([STORAGE_KEYS.STUDENTS, STORAGE_KEYS.POSTS, STORAGE_KEYS.EVENTS]);

function emitDataChange() {
  window.dispatchEvent(new Event(DATA_EVENT));
}

// Pages use this to refresh their lists when data changes in this or another tab.
export function subscribeToDataChanges(callback: () => void): () => void {
  window.addEventListener(DATA_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(DATA_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function cloneValue<T>(value: T): T {
  if (value === null || typeof value !== 'object') return value;
  try {
    return JSON.parse(JSON.stringify(value)) as T;
  } catch {
    return value;
  }
}

export function getFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) return cloneValue(fallback); // Never mutate module-level seed data.
    const parsed: unknown = JSON.parse(item);
    if (ARRAY_KEYS.has(key) && !Array.isArray(parsed)) return cloneValue(fallback);
    return parsed as T;
  } catch {
    return cloneValue(fallback);
  }
}

export function saveToStorage<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    emitDataChange();
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

export function removeFromStorage(key: string): void {
  try {
    localStorage.removeItem(key);
    emitDataChange();
  } catch (e) {
    console.error('Failed to remove from localStorage:', e);
  }
}

// Students
import { studentsData as defaultStudents, postsData as defaultPosts, calendarEvents as defaultEvents } from './content';

export function getStudents() {
  return getFromStorage(STORAGE_KEYS.STUDENTS, defaultStudents);
}

export function saveStudents(students: typeof defaultStudents) {
  saveToStorage(STORAGE_KEYS.STUDENTS, students);
}

export function addStudent(student: Omit<typeof defaultStudents[0], 'id'>) {
  const students = getStudents();
  const newStudent = { ...student, id: Date.now() };
  students.push(newStudent);
  saveStudents(students);
  return newStudent;
}

export function updateStudent(id: number, updates: Partial<typeof defaultStudents[0]>) {
  const students = getStudents();
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updates };
    saveStudents(students);
  }
  return students;
}

export function deleteStudent(id: number) {
  const students = getStudents().filter(s => s.id !== id);
  saveStudents(students);
  return students;
}

// Posts
export function getPosts() {
  return getFromStorage(STORAGE_KEYS.POSTS, defaultPosts);
}

export function savePosts(posts: typeof defaultPosts) {
  saveToStorage(STORAGE_KEYS.POSTS, posts);
}

export function addPost(post: any) {
  const posts = getPosts();
  // Invariant: stored post HTML is always sanitized, whichever UI wrote it.
  const safePost = typeof post?.content === 'string'
    ? { ...post, content: sanitizeHtml(post.content) }
    : post;
  const newPost = { ...safePost, id: Date.now() };
  posts.unshift(newPost);
  savePosts(posts);
  return newPost;
}

export function updatePost(id: number, updates: Partial<typeof defaultPosts[0]>) {
  const posts = getPosts();
  const index = posts.findIndex(p => p.id === id);
  if (index !== -1) {
    const safeUpdates = typeof updates.content === 'string'
      ? { ...updates, content: sanitizeHtml(updates.content) }
      : updates;
    posts[index] = { ...posts[index], ...safeUpdates };
    savePosts(posts);
  }
  return posts;
}

export function deletePost(id: number) {
  const posts = getPosts().filter(p => p.id !== id);
  savePosts(posts);
  return posts;
}

export function incrementPostViews(id: number) {
  const posts = getPosts();
  const index = posts.findIndex(p => p.id === id);
  if (index !== -1) {
    posts[index] = { ...posts[index], views: (posts[index].views || 0) + 1 };
    savePosts(posts);
  }
  return posts;
}

// Events
export function getEvents() {
  return getFromStorage(STORAGE_KEYS.EVENTS, defaultEvents);
}

export function saveEvents(events: typeof defaultEvents) {
  saveToStorage(STORAGE_KEYS.EVENTS, events);
}

export function addEvent(event: Omit<typeof defaultEvents[0], 'id'>) {
  const events = getEvents();
  const newEvent = { ...event, id: Date.now() };
  events.push(newEvent);
  saveEvents(events);
  return newEvent;
}

export function updateEvent(id: number, updates: Partial<typeof defaultEvents[0]>) {
  const events = getEvents();
  const index = events.findIndex(e => e.id === id);
  if (index !== -1) {
    events[index] = { ...events[index], ...updates };
    saveEvents(events);
  }
  return events;
}

export function deleteEvent(id: number) {
  const events = getEvents().filter(e => e.id !== id);
  saveEvents(events);
  return events;
}

export function resetSampleData() {
  removeFromStorage(STORAGE_KEYS.STUDENTS);
  removeFromStorage(STORAGE_KEYS.POSTS);
  removeFromStorage(STORAGE_KEYS.EVENTS);
  removeFromStorage(STORAGE_KEYS.DRAFT);
}

export { STORAGE_KEYS };
