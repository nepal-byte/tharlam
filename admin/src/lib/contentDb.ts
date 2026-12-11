import { useCallback, useEffect, useState } from 'react';
import { supabase } from './supabase';

// Pass 6: Supabase data-access for singleton content sections.
// Editors load/save through here instead of the localStorage content store.
// Rows are the Pass 2 singletons (slug = table name): `translations` holds
// per-locale text objects matching the shared/* *Text types, plus an optional
// `_shared` bag for non-localized extras (uploaded images, migrated in Pass 5).
//
// Merge semantics: Pass 2 seed rows contain empty values for untouched fields,
// exactly like "no override" in the old localStorage model. Loading therefore
// overlays the DB locale onto the shared *Defaults, skipping empty DB values,
// so untouched fields still show the real default content. Saving writes the
// editor's full text object for that locale (other locales/_shared preserved
// by read-merge-write). Reset writes the defaults for that locale back.

export type ContentLang = 'en' | 'ne' | 'bo';
export type SingletonTranslations = Record<string, unknown> & {
  en: Record<string, unknown>;
  ne: Record<string, unknown>;
  bo: Record<string, unknown>;
  _shared?: Record<string, unknown>;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isEmptyValue(value: unknown): boolean {
  if (value === null || value === undefined || value === '') return true;
  if (Array.isArray(value)) return value.length === 0;
  if (isRecord(value)) return Object.values(value).every(isEmptyValue);
  return false;
}

/** Overlay non-empty DB values onto defaults (deep for plain objects). */
function overlayOnto(defaults: unknown, db: unknown): unknown {
  if (isRecord(defaults) && isRecord(db)) {
    const out: Record<string, unknown> = { ...defaults };
    for (const [key, dbValue] of Object.entries(db)) {
      out[key] = key in defaults ? overlayOnto(defaults[key], dbValue) : dbValue;
    }
    return out;
  }
  return isEmptyValue(db) ? defaults : db;
}

function differsFromDefaults(db: unknown, defaults: unknown): boolean {
  if (isEmptyValue(db)) return false;
  if (isRecord(db) && isRecord(defaults)) {
    return Object.entries(db).some(([key, value]) => differsFromDefaults(value, defaults[key]));
  }
  if (Array.isArray(db)) return JSON.stringify(db) !== JSON.stringify(defaults ?? []);
  return db !== defaults;
}

function normalizeTranslations(raw: unknown): SingletonTranslations {
  const base = isRecord(raw) ? raw : {};
  return {
    ...base,
    en: isRecord(base.en) ? base.en : {},
    ne: isRecord(base.ne) ? base.ne : {},
    bo: isRecord(base.bo) ? base.bo : {},
  };
}

export async function fetchSingletonTranslations(table: string): Promise<SingletonTranslations> {
  const { data, error } = await supabase
    .from(table)
    .select('translations')
    .eq('slug', table)
    .maybeSingle();
  if (error) throw new Error(`Could not load ${table}: ${error.message}`);
  return normalizeTranslations(data?.translations);
}

async function writeSingletonTranslations(
  table: string,
  mutate: (current: SingletonTranslations) => SingletonTranslations,
): Promise<void> {
  const { data: existing, error: selError } = await supabase
    .from(table)
    .select('translations, published_at')
    .eq('slug', table)
    .maybeSingle();
  if (selError) throw new Error(`Could not read ${table}: ${selError.message}`);

  const translations = mutate(normalizeTranslations(existing?.translations));
  const { error } = await supabase.from(table).upsert(
    {
      slug: table,
      status: 'published',
      translations,
      published_at: existing?.published_at ?? new Date().toISOString(),
    },
    { onConflict: 'slug' },
  );
  if (error) throw new Error(`Could not save ${table}: ${error.message}`);
}

/** Save one locale's full text object, preserving other locales and _shared. */
export async function saveSingletonText<T extends object>(
  table: string,
  lang: ContentLang,
  text: T,
): Promise<void> {
  await writeSingletonTranslations(table, (current) => ({
    ...current,
    [lang]: text as unknown as Record<string, unknown>,
  }));
}

/** Reset one locale back to the shared defaults by writing them explicitly. */
export async function resetSingletonText<T extends object>(
  table: string,
  lang: ContentLang,
  defaults: Record<ContentLang, T>,
): Promise<void> {
  await writeSingletonTranslations(table, (current) => ({
    ...current,
    [lang]: defaults[lang] as unknown as Record<string, unknown>,
  }));
}

/** Set (value) or delete (null) one _shared key, preserving everything else. */
export async function setSingletonShared(
  table: string,
  key: string,
  value: unknown,
): Promise<void> {
  await writeSingletonTranslations(table, (current) => {
    const shared = { ...(current._shared ?? {}) };
    if (value === null) delete shared[key];
    else shared[key] = value;
    return { ...current, _shared: shared };
  });
}

export function useSingletonText<T extends object>(
  table: string,
  lang: ContentLang,
  defaults: Record<ContentLang, T>,
): { text: T; hasOverride: boolean; loading: boolean; reload: () => void } {
  const [text, setText] = useState<T>(() => defaults[lang]);
  const [hasOverride, setHasOverride] = useState(false);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  const reload = useCallback(() => setReloadKey((n) => n + 1), []);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchSingletonTranslations(table)
      .then((translations) => {
        if (!mounted) return;
        const dbLocale = translations[lang];
        setText(overlayOnto(defaults[lang], dbLocale) as T);
        setHasOverride(differsFromDefaults(dbLocale, defaults[lang]));
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        console.error(`Could not load ${table} (${lang}):`, err);
        setText(defaults[lang]);
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
    // defaults is a module-level constant per editor; reloadKey drives refetch after save/reset.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table, lang, reloadKey]);

  return { text, hasOverride, loading, reload };
}

export function useSingletonImage(
  table: string,
  sharedKey: string,
): {
  image: string | null;
  loading: boolean;
  setImage: (url: string) => Promise<void>;
  clearImage: () => Promise<void>;
} {
  const [image, setImageValue] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchSingletonTranslations(table)
      .then((translations) => {
        if (!mounted) return;
        const value = translations._shared?.[sharedKey];
        setImageValue(typeof value === 'string' && value ? value : null);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        console.error(`Could not load ${table} image:`, err);
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [table, sharedKey]);

  const setImage = useCallback(
    async (url: string) => {
      await setSingletonShared(table, sharedKey, url);
      setImageValue(url);
    },
    [table, sharedKey],
  );

  const clearImage = useCallback(async () => {
    await setSingletonShared(table, sharedKey, null);
    setImageValue(null);
  }, [table, sharedKey]);

  return { image, loading, setImage, clearImage };
}

export function useSingletonImages(
  table: string,
  sharedKey: string,
): {
  images: (string | null)[];
  loading: boolean;
  setImageAt: (index: number, url: string) => Promise<void>;
  clearImageAt: (index: number) => Promise<void>;
} {
  const [images, setImages] = useState<(string | null)[]>([]);
  const [loading, setLoading] = useState(true);

  const applyRecord = useCallback((record: unknown) => {
    if (!isRecord(record)) {
      setImages([]);
      return;
    }
    const maxIndex = Object.keys(record).reduce((max, k) => {
      const n = Number(k);
      return Number.isInteger(n) && n >= 0 ? Math.max(max, n) : max;
    }, -1);
    setImages(
      Array.from({ length: maxIndex + 1 }, (_, i) => {
        const v = record[String(i)];
        return typeof v === 'string' && v ? v : null;
      }),
    );
  }, []);

  useEffect(() => {
    let mounted = true;
    fetchSingletonTranslations(table)
      .then((translations) => {
        if (!mounted) return;
        applyRecord(translations._shared?.[sharedKey]);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        console.error(`Could not load ${table} images:`, err);
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [table, sharedKey, applyRecord]);

  const mutateAt = useCallback(
    async (index: number, url: string | null) => {
      const translations = await fetchSingletonTranslations(table);
      const record: Record<string, unknown> = isRecord(translations._shared?.[sharedKey])
        ? { ...(translations._shared?.[sharedKey] as Record<string, unknown>) }
        : {};
      if (url === null) delete record[String(index)];
      else record[String(index)] = url;
      await setSingletonShared(table, sharedKey, record);
      applyRecord(record);
    },
    [table, sharedKey, applyRecord],
  );

  const setImageAt = useCallback(
    async (index: number, url: string) => {
      await mutateAt(index, url);
    },
    [mutateAt],
  );

  const clearImageAt = useCallback(
    async (index: number) => {
      await mutateAt(index, null);
    },
    [mutateAt],
  );

  return { images, loading, setImageAt, clearImageAt };
}

// ── Collections (Pass 8): posts / students / calendar events ────────────────
// Legacy shapes mirror the old localStorage records so existing pages keep
// working; mapping to/from the Pass 2 columns happens here and only here.
// Ids are DB uuids (as strings); posts are additionally keyed by slug.

export interface AdminPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  image: string | null;
  status: string;
  views: number;
}

export interface AdminStudent {
  id: string;
  rollNo: string;
  name: string;
  class: string;
  section: string;
  dob: string;
  gender: string;
  parentName: string;
  parentContact: string;
  address: string;
  grade: string;
  admissionDate: string;
  avatar: string;
}

export interface AdminEvent {
  id: string;
  title: string;
  date: string;
  type: string;
  color: string;
}

const POST_TYPE_MAP: Record<string, string> = {
  events: 'events', notices: 'notices', achievements: 'achievements',
  updates: 'updates', announcements: 'announcements',
};
const STATUS_TO_DB: Record<string, string> = {
  published: 'published', draft: 'draft', review: 'archived',
};
const STATUS_FROM_DB: Record<string, string> = {
  published: 'Published', draft: 'Draft', archived: 'Review',
};

function slugifyPostTitle(title: string): string {
  const slug = title
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return slug || 'post';
}

function mapPostRow(row: Record<string, unknown>): AdminPost {
  return {
    id: String(row.id ?? ''),
    slug: String(row.slug ?? ''),
    title: String(row.title ?? ''),
    category: String(row.category ?? ''),
    author: String(row.author ?? ''),
    date: typeof row.published_at === 'string' ? row.published_at.slice(0, 10) : '',
    excerpt: String(row.excerpt ?? ''),
    content: String(row.content ?? ''),
    image: typeof row.image_url === 'string' && row.image_url ? row.image_url : null,
    status: STATUS_FROM_DB[String(row.status ?? '')] ?? 'Draft',
    views: typeof row.views === 'number' ? row.views : 0,
  };
}

export async function fetchPosts(): Promise<AdminPost[]> {
  const { data, error } = await supabase
    .from('posts')
    .select('id, slug, category, title, excerpt, content, author, image_url, views, status, published_at')
    .is('deleted_at', null)
    .order('published_at', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false });
  if (error) throw new Error(`Could not load posts: ${error.message}`);
  return (data ?? []).map((r) => mapPostRow(r as Record<string, unknown>));
}

export interface PostPayload {
  title: string;
  category: string;
  author: string;
  excerpt: string;
  content: string;
  image: string | null;
  status: string;
  views?: number;
  date?: string;
}

/** Create or update a post by slug; returns the saved legacy-shaped post. */
export async function upsertPost(slug: string, payload: PostPayload): Promise<AdminPost> {
  const dbStatus = STATUS_TO_DB[payload.status.trim().toLowerCase()] ?? 'draft';
  const { data: existing } = await supabase
    .from('posts').select('published_at').eq('slug', slug).maybeSingle();
  const publishedAt =
    dbStatus === 'published'
      ? (payload.date && /^\d{4}-\d{2}-\d{2}/.test(payload.date) ? `${payload.date.slice(0, 10)}T00:00:00Z` : existing?.published_at ?? new Date().toISOString())
      : existing?.published_at ?? null;
  const row = {
    slug,
    locale: 'en',
    post_type: POST_TYPE_MAP[payload.category.trim().toLowerCase()] ?? 'updates',
    category: payload.category,
    title: payload.title,
    excerpt: payload.excerpt,
    content: payload.content,
    author: payload.author,
    image_url: payload.image,
    views: payload.views ?? 0,
    status: dbStatus,
    published_at: publishedAt,
  };
  const { data, error } = await supabase
    .from('posts').upsert(row, { onConflict: 'slug' }).select().single();
  if (error) throw new Error(`Could not save post: ${error.message}`);
  return mapPostRow(data as Record<string, unknown>);
}

/** Save from CreatePost: slug derived from the title (stable across saves via slug ref). */
export async function savePost(payload: PostPayload): Promise<AdminPost> {
  return upsertPost(slugifyPostTitle(payload.title), payload);
}

export async function updatePost(id: string, updates: Partial<AdminPost>): Promise<void> {
  const patch: Record<string, unknown> = {};
  if (updates.title !== undefined) patch.title = updates.title;
  if (updates.category !== undefined) {
    patch.category = updates.category;
    patch.post_type = POST_TYPE_MAP[updates.category.trim().toLowerCase()] ?? 'updates';
  }
  if (updates.author !== undefined) patch.author = updates.author;
  if (updates.excerpt !== undefined) patch.excerpt = updates.excerpt;
  if (updates.content !== undefined) patch.content = updates.content;
  if (updates.image !== undefined) patch.image_url = updates.image;
  if (updates.views !== undefined) patch.views = updates.views;
  if (updates.status !== undefined) {
    patch.status = STATUS_TO_DB[updates.status.trim().toLowerCase()] ?? 'draft';
    if (patch.status === 'published') patch.published_at = new Date().toISOString();
  }
  const { error } = await supabase.from('posts').update(patch).eq('id', id);
  if (error) throw new Error(`Could not update post: ${error.message}`);
}

export async function softDeletePost(id: string): Promise<void> {
  const { error } = await supabase.from('posts').update({ deleted_at: new Date().toISOString() }).eq('id', id);
  if (error) throw new Error(`Could not delete post: ${error.message}`);
}

export async function incrementPostViews(id: string): Promise<void> {
  const { data, error } = await supabase.from('posts').select('views').eq('id', id).maybeSingle();
  if (error) throw new Error(`Could not read post views: ${error.message}`);
  const { error: updError } = await supabase
    .from('posts').update({ views: (data?.views ?? 0) + 1 }).eq('id', id);
  if (updError) throw new Error(`Could not update post views: ${updError.message}`);
}

function mapStudentRow(row: Record<string, unknown>): AdminStudent {
  const str = (k: string) => String(row[k] ?? '');
  return {
    id: String(row.id ?? ''),
    rollNo: str('roll_no'),
    name: str('full_name'),
    class: str('class_level'),
    section: str('section'),
    dob: typeof row.date_of_birth === 'string' ? row.date_of_birth : '',
    gender: str('gender'),
    parentName: str('parent_name'),
    parentContact: str('parent_contact'),
    address: str('address'),
    grade: str('grade'),
    admissionDate: typeof row.admission_date === 'string' ? row.admission_date : '',
    avatar: str('avatar'),
  };
}

export async function fetchStudents(): Promise<AdminStudent[]> {
  const { data, error } = await supabase
    .from('students')
    .select('*')
    .is('deleted_at', null)
    .order('roll_no', { ascending: true });
  if (error) throw new Error(`Could not load students: ${error.message}`);
  return (data ?? []).map((r) => mapStudentRow(r as Record<string, unknown>));
}

export async function saveStudent(data: Omit<AdminStudent, 'id'> & { id?: string }): Promise<void> {
  const row = {
    locale: 'en',
    status: 'published',
    roll_no: data.rollNo,
    full_name: data.name,
    class_level: data.class,
    section: data.section,
    date_of_birth: data.dob || null,
    gender: data.gender,
    parent_name: data.parentName,
    parent_contact: data.parentContact,
    address: data.address,
    grade: data.grade,
    admission_date: data.admissionDate || null,
    avatar: data.avatar,
  };
  if (data.id) {
    const { error } = await supabase.from('students').update(row).eq('id', data.id);
    if (error) throw new Error(`Could not update student: ${error.message}`);
    return;
  }
  const { data: existing } = await supabase
    .from('students').select('id').eq('roll_no', data.rollNo).is('deleted_at', null).maybeSingle();
  const { error } = existing
    ? await supabase.from('students').update(row).eq('id', existing.id)
    : await supabase.from('students').insert(row);
  if (error) throw new Error(`Could not save student: ${error.message}`);
}

export async function softDeleteStudent(id: string): Promise<void> {
  const { error } = await supabase.from('students').update({ deleted_at: new Date().toISOString() }).eq('id', id);
  if (error) throw new Error(`Could not delete student: ${error.message}`);
}

function mapEventRow(row: Record<string, unknown>): AdminEvent {
  return {
    id: String(row.id ?? ''),
    title: String(row.title ?? ''),
    date: typeof row.starts_at === 'string' ? row.starts_at.slice(0, 10) : '',
    type: String(row.event_type ?? 'event'),
    color: String(row.color ?? ''),
  };
}

export async function fetchEvents(): Promise<AdminEvent[]> {
  const { data, error } = await supabase
    .from('calendar_events')
    .select('*')
    .is('deleted_at', null)
    .order('starts_at', { ascending: true });
  if (error) throw new Error(`Could not load events: ${error.message}`);
  return (data ?? []).map((r) => mapEventRow(r as Record<string, unknown>));
}

export async function saveEvent(data: Omit<AdminEvent, 'id'>, id?: string): Promise<void> {
  const row = {
    locale: 'en',
    status: 'published',
    title: data.title,
    starts_at: `${data.date}T00:00:00Z`,
    event_type: data.type,
    color: data.color,
  };
  const { error } = id
    ? await supabase.from('calendar_events').update(row).eq('id', id)
    : await supabase.from('calendar_events').insert(row);
  if (error) throw new Error(`Could not save event: ${error.message}`);
}

export async function softDeleteEvent(id: string): Promise<void> {
  const { error } = await supabase.from('calendar_events').update({ deleted_at: new Date().toISOString() }).eq('id', id);
  if (error) throw new Error(`Could not delete event: ${error.message}`);
}

// ── School settings (settings singleton, slug 'site-settings') ──────────────

export interface SettingsData {
  schoolName: string;
  schoolAddress: string;
  contactEmail: string;
  contactPhone: string;
  academicYear: string;
  profilePhoto?: string;
  adminFirstName: string;
  adminLastName: string;
  adminDesignation: string;
}

export const defaultSchoolSettings: SettingsData = {
  schoolName: 'Tharlam Manjushree School',
  schoolAddress: 'Kathmandu, Nepal',
  contactEmail: 'admin@tharlammj.edu.np',
  contactPhone: '+977-1-4XXXXXX',
  academicYear: '2024-2025',
  profilePhoto: '',
  adminFirstName: 'TM',
  adminLastName: 'School',
  adminDesignation: 'tharlam manjushree school',
};

function mapSettingsRow(row: Record<string, unknown> | null): SettingsData {
  const str = (k: string, fallback: string) => {
    const v = row?.[k];
    return typeof v === 'string' && v ? v : fallback;
  };
  return {
    schoolName: str('site_name', defaultSchoolSettings.schoolName),
    schoolAddress: str('school_address', defaultSchoolSettings.schoolAddress),
    contactEmail: str('contact_email', defaultSchoolSettings.contactEmail),
    contactPhone: str('contact_phone', defaultSchoolSettings.contactPhone),
    academicYear: str('academic_year', defaultSchoolSettings.academicYear),
    profilePhoto: typeof row?.logo_url === 'string' ? row.logo_url : '',
    adminFirstName: str('admin_first_name', defaultSchoolSettings.adminFirstName),
    adminLastName: str('admin_last_name', defaultSchoolSettings.adminLastName),
    adminDesignation: str('admin_designation', defaultSchoolSettings.adminDesignation),
  };
}

export async function fetchSchoolSettings(): Promise<SettingsData> {
  const { data, error } = await supabase
    .from('settings').select('*').eq('slug', 'site-settings').maybeSingle();
  if (error) throw new Error(`Could not load settings: ${error.message}`);
  return mapSettingsRow(data as Record<string, unknown> | null);
}

export async function saveSchoolSettings(data: SettingsData): Promise<SettingsData> {
  const row = {
    slug: 'site-settings',
    site_name: data.schoolName,
    school_address: data.schoolAddress,
    contact_email: data.contactEmail,
    contact_phone: data.contactPhone,
    academic_year: data.academicYear,
    logo_url: data.profilePhoto ?? '',
    admin_first_name: data.adminFirstName,
    admin_last_name: data.adminLastName,
    admin_designation: data.adminDesignation,
  };
  const { data: saved, error } = await supabase
    .from('settings').upsert(row, { onConflict: 'slug' }).select().single();
  if (error) throw new Error(`Could not save settings: ${error.message}`);
  return mapSettingsRow(saved as Record<string, unknown>);
}

/** Defaults-first school settings for chrome UI (Header/Dashboard). */
export function useSchoolSettings(): SettingsData {
  const [settings, setSettings] = useState<SettingsData>(() => ({ ...defaultSchoolSettings }));
  useEffect(() => {
    let mounted = true;
    fetchSchoolSettings()
      .then((s) => { if (mounted) setSettings(s); })
      .catch((err) => console.error('Could not load settings:', err));
    return () => {
      mounted = false;
    };
  }, []);
  return settings;
}

/** DB replacement for the old localStorage sample-data reset: soft-delete all collections. */
export async function resetSampleDataDb(): Promise<void> {
  const now = new Date().toISOString();
  for (const table of ['posts', 'students', 'calendar_events'] as const) {
    const { error } = await supabase.from(table).update({ deleted_at: now }).is('deleted_at', null);
    if (error) throw new Error(`Could not reset ${table}: ${error.message}`);
  }
}
