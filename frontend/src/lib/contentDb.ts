import { useEffect, useState } from 'react';
import { supabase } from './supabase';

// Pass 7: read-only Supabase data-access for the public site.
// Singleton sections are fetched from their Pass 2 tables and merged over the
// shared *Defaults, so pages render real default content immediately and then
// swap in admin-saved translations for the current language when they arrive
// (no blank/loading screen needed for singletons). Empty DB values from the
// Pass 2 seed are treated as "no override", matching Pass 5/6 semantics.
// Images come from translations._shared (public Storage URLs set by Pass 6).

export type ContentLang = 'en' | 'ne' | 'bo';

type Translations = Record<string, unknown> & {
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

function stripEmpty(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stripEmpty);
  if (isRecord(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (!isEmptyValue(v)) out[k] = stripEmpty(v) ?? v;
    }
    return out;
  }
  return value;
}

async function fetchTranslations(table: string): Promise<Translations | null> {
  const { data, error } = await supabase
    .from(table)
    .select('translations')
    .eq('slug', table)
    .maybeSingle();
  if (error) throw new Error(`Could not load ${table}: ${error.message}`);
  if (!data) return null;
  const raw = isRecord(data.translations) ? data.translations : {};
  return {
    ...raw,
    en: isRecord(raw.en) ? raw.en : {},
    ne: isRecord(raw.ne) ? raw.ne : {},
    bo: isRecord(raw.bo) ? raw.bo : {},
  };
}

/** Localized text for one singleton section (defaults until the fetch lands). */
export function useSingletonText<T extends object>(
  table: string,
  lang: ContentLang,
  defaults: Record<ContentLang, T>,
): T {
  const [text, setText] = useState<T>(() => defaults[lang]);

  useEffect(() => {
    let mounted = true;
    fetchTranslations(table)
      .then((translations) => {
        if (mounted && translations) {
          setText(overlayOnto(defaults[lang], translations[lang]) as T);
        }
      })
      .catch((err) => console.error(`Could not load ${table} (${lang}):`, err));
    return () => {
      mounted = false;
    };
    // defaults is a module-level constant per section.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table, lang]);

  return text;
}

/** Raw (empty-stripped) DB locale object, for components that merge themselves. */
export function useSingletonLocale<T extends object>(table: string, lang: ContentLang): Partial<T> {
  const [locale, setLocale] = useState<Partial<T>>({});

  useEffect(() => {
    let mounted = true;
    fetchTranslations(table)
      .then((translations) => {
        if (mounted && translations) {
          setLocale(stripEmpty(translations[lang]) as Partial<T>);
        }
      })
      .catch((err) => console.error(`Could not load ${table} (${lang}):`, err));
    return () => {
      mounted = false;
    };
  }, [table, lang]);

  return locale;
}

/** Single shared image URL (from _shared), or null until/unless set. */
export function useSingletonImage(table: string, sharedKey: string): string | null {
  const [image, setImage] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchTranslations(table)
      .then((translations) => {
        if (!mounted || !translations) return;
        const value = translations._shared?.[sharedKey];
        setImage(typeof value === 'string' && value ? value : null);
      })
      .catch((err) => console.error(`Could not load ${table} image:`, err));
    return () => {
      mounted = false;
    };
  }, [table, sharedKey]);

  return image;
}

/** Indexed shared images (record of numeric keys in _shared → array). */
export function useSingletonImages(table: string, sharedKey: string): (string | null)[] {
  const [images, setImages] = useState<(string | null)[]>([]);

  useEffect(() => {
    let mounted = true;
    fetchTranslations(table)
      .then((translations) => {
        if (!mounted) return;
        const record = translations?._shared?.[sharedKey];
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
            // Flat maps hold one URL per index (gallery); nested maps hold an
            // array of URLs per index (students districts) — normalize both.
            if (Array.isArray(v)) return v.filter((x): x is string => typeof x === 'string' && Boolean(x));
            return typeof v === 'string' && v ? v : null;
          }) as (string | null)[],
        );
      })
      .catch((err) => console.error(`Could not load ${table} images:`, err));
    return () => {
      mounted = false;
    };
  }, [table, sharedKey]);

  return images;
}

// ── Collections (posts / calendar events), mapped to the legacy shapes the
// pages already render. Posts use their slug as `id` so existing
// /posts/:id links keep working; RLS already restricts anon to published rows.

export interface LegacyPost {
  id: string;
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

export interface LegacyEvent {
  id: string;
  title: string;
  date: string;
  type: string;
  color: string;
}

const POST_SELECT =
  'slug, post_type, category, title, excerpt, content, author, image_url, views, status, published_at';

function mapPost(row: Record<string, unknown>): LegacyPost {
  return {
    id: String(row.slug ?? ''),
    title: String(row.title ?? ''),
    category: String(row.category ?? ''),
    author: String(row.author ?? ''),
    date: typeof row.published_at === 'string' ? row.published_at.slice(0, 10) : '',
    excerpt: String(row.excerpt ?? ''),
    content: String(row.content ?? ''),
    image: typeof row.image_url === 'string' && row.image_url ? row.image_url : null,
    status:
      row.status === 'published' ? 'Published' : row.status === 'archived' ? 'Review' : 'Draft',
    views: typeof row.views === 'number' ? row.views : 0,
  };
}

export function usePosts(): { posts: LegacyPost[]; loading: boolean } {
  const [posts, setPosts] = useState<LegacyPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    supabase
      .from('posts')
      .select(POST_SELECT)
      .eq('status', 'published')
      .is('deleted_at', null)
      .order('published_at', { ascending: false })
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error) console.error('Could not load posts:', error.message);
        setPosts((data ?? []).map((r) => mapPost(r as Record<string, unknown>)));
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { posts, loading };
}

export function usePostBySlug(slug: string | undefined): { post: LegacyPost | null; loading: boolean } {
  const [post, setPost] = useState<LegacyPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    if (!slug) {
      setPost(null);
      setLoading(false);
      return;
    }
    supabase
      .from('posts')
      .select(POST_SELECT)
      .eq('slug', slug)
      .eq('status', 'published')
      .is('deleted_at', null)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error) console.error('Could not load post:', error.message);
        setPost(data ? mapPost(data as Record<string, unknown>) : null);
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [slug]);

  return { post, loading };
}

// ── Form submissions (Pass 8): anon INSERT-only tables (0012). ─────────────
// reCAPTCHA v3: the caller obtains a token via executeRecaptcha() and passes
// it here; we verify it server-side (verify-recaptcha Edge Function) BEFORE
// inserting. Verification failure (or the function being unreachable)
// blocks the insert — fail closed.

async function verifyRecaptcha(token: string, action: string): Promise<string | null> {
  try {
    const { data: session } = await supabase.auth.getSession();
    const bearer = session?.session?.access_token ?? import.meta.env.VITE_SUPABASE_ANON_KEY;
    const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/verify-recaptcha`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${bearer}`,
        apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({ token, action }),
    });
    const payload = (await res.json().catch(() => null)) as { valid?: unknown } | null;
    if (!res.ok || payload?.valid !== true) {
      throw new Error('reCAPTCHA verification failed');
    }
    return null;
  } catch {
    return 'reCAPTCHA verification failed';
  }
}

export async function submitContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
  locale: ContentLang;
  recaptchaToken: string;
}): Promise<string | null> {
  const verifyError = await verifyRecaptcha(input.recaptchaToken, 'contact_form');
  if (verifyError) return verifyError;
  const { recaptchaToken: _token, ...row } = input;
  const { error } = await supabase.from('contact_messages').insert(row);
  return error ? `Could not send your message: ${error.message}` : null;
}

export async function submitAdmissionApplication(input: {
  studentName: string;
  age: string;
  grade: string;
  parentName: string;
  email: string;
  phone: string;
  locale: ContentLang;
  recaptchaToken: string;
}): Promise<string | null> {
  const verifyError = await verifyRecaptcha(input.recaptchaToken, 'admission_form');
  if (verifyError) return verifyError;
  const { error } = await supabase.from('admission_applications').insert({
    student_name: input.studentName,
    age: input.age,
    grade: input.grade,
    parent_name: input.parentName,
    email: input.email,
    phone: input.phone,
    locale: input.locale,
  });
  return error ? `Could not submit your application: ${error.message}` : null;
}

export function useEvents(): { events: LegacyEvent[]; loading: boolean } {
  const [events, setEvents] = useState<LegacyEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    supabase
      .from('calendar_events')
      .select('id, title, starts_at, event_type, color')
      .eq('status', 'published')
      .is('deleted_at', null)
      .order('starts_at', { ascending: true })
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error) console.error('Could not load events:', error.message);
        setEvents(
          (data ?? []).map((r) => ({
            id: String(r.id),
            title: String(r.title ?? ''),
            date: typeof r.starts_at === 'string' ? r.starts_at.slice(0, 10) : '',
            type: String(r.event_type ?? 'event'),
            color: String(r.color ?? ''),
          })),
        );
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { events, loading };
}
