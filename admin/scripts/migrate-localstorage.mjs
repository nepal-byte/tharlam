// Pass 5 (one-time): migrate browser localStorage data into Supabase.
//
// HOW TO EXPORT (do this first, in the browser origin where the admin data
// was actually used — usually http://localhost:3000, the frontend origin that
// proxies /admin; if you used http://localhost:3001 directly, export there
// instead, localStorage is per-origin):
//   1. Open that origin, press F12 (DevTools) → Console tab.
//   2. Paste the snippet below and press Enter. It downloads
//      tharlam-localstorage-export.json with every localStorage key.
//   3. Put the downloaded file at admin/scripts/localstorage-export.json
//      (or pass its path as the first argument). Do not hand-edit it.
//
//   (() => {
//     const out = {};
//     for (let i = 0; i < localStorage.length; i++) {
//       const k = localStorage.key(i);
//       const v = localStorage.getItem(k);
//       try { out[k] = JSON.parse(v); } catch { out[k] = v; }
//     }
//     const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
//     const a = document.createElement('a');
//     a.href = URL.createObjectURL(blob);
//     a.download = 'tharlam-localstorage-export.json';
//     a.click();
//     URL.revokeObjectURL(a.href);
//     console.log('Exported keys:', Object.keys(out));
//   })()
//
// USAGE (from admin/):
//   node scripts/migrate-localstorage.mjs [export.json]            # dry-run (default, read-only)
//   node scripts/migrate-localstorage.mjs [export.json] --apply    # writes to Supabase
// Credentials: VITE_SUPABASE_URL from admin/.env.local, secret key from repo
// root .env.local (SUPABASE_SERVICE_ROLE_KEY, server-only).
//
// MAPPING (schema from Pass 2):
//   site_content.<entity>          -> <entity table> translations merge per locale
//   site_content.<entity>Image(s) -> same table, translations._shared[<key>]
//                                     (data-URL images are uploaded to the
//                                     public-images bucket and replaced by URL)
//   tms_settings                   -> settings row (slug 'site-settings')
//   tms_students                   -> students (by roll_no)
//   tms_posts                      -> posts (by slug; status/type mapped)
//   tms_events                     -> calendar_events (deduped by title+starts_at)
//   tms_account / tms_post_draft / theme / language keys -> skipped (reported)
import { readFileSync, existsSync } from 'node:fs';
import { createHash, randomUUID } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const here = dirname(fileURLToPath(import.meta.url));
const adminDir = dirname(here);
const repoRoot = dirname(adminDir);
const args = process.argv.slice(2);
const apply = args.includes('--apply');
const exportPath = resolve(args.find((a) => !a.startsWith('--')) || join(here, 'localstorage-export.json'));

function readEnv(path) {
  const out = {};
  if (!existsSync(path)) return out;
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (m) out[m[1]] = m[2].trim();
  }
  return out;
}

const url = process.env.VITE_SUPABASE_URL || readEnv(join(adminDir, '.env.local')).VITE_SUPABASE_URL;
const serviceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || readEnv(join(repoRoot, '.env.local')).SUPABASE_SERVICE_ROLE_KEY;
if (!url || url.includes('placeholder') || !serviceKey || serviceKey.includes('placeholder')) {
  console.error('Missing real VITE_SUPABASE_URL (admin/.env.local) or SUPABASE_SERVICE_ROLE_KEY (root .env.local).');
  process.exit(1);
}
if (!existsSync(exportPath)) {
  console.error(`Export file not found: ${exportPath}`);
  console.error('Export localStorage from the browser first (see header of this script).');
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const LOCALES = ['en', 'ne', 'bo'];
const ENTITY_TO_TABLE = {
  aboutCta: 'about_cta', aboutGuidance: 'about_guidance', aboutHero: 'about_hero',
  aboutRoots: 'about_roots', aboutWhatWeDo: 'about_what_we_do', aboutWhoWeAre: 'about_who_we_are',
  admissionForm: 'admission_form', admissionHero: 'admission_hero', contactHero: 'contact_hero',
  contactInfoAndForm: 'contact_info_form', donateBank: 'donate_bank', donateCta: 'donate_cta',
  donateHero: 'donate_hero', donateWhy: 'donate_why', expenses: 'expenses', gallery: 'gallery',
  homeCta: 'home_cta', homeFoundation: 'home_foundation', homeGraduates: 'home_graduates',
  homeHero: 'home_hero', homeHeroText: 'home_hero_text', homeIntro: 'home_intro',
  homeLeadership: 'home_leadership', programsAcademics: 'programs_academics',
  programsGradeLevels: 'programs_grade_levels', programsHero: 'programs_hero',
  studentsDistricts: 'students_districts', studentsHero: 'students_hero',
};
// Non-localized image extras stored next to the text entity in site_content.
const IMAGE_EXTRA_TO_TABLE = {
  aboutHeroImage: 'about_hero', aboutWhoWeAreImage: 'about_who_we_are',
  admissionHeroImage: 'admission_hero', donateHeroImage: 'donate_hero',
  galleryImages: 'gallery', homeFoundationImage: 'home_foundation',
  homeHeroImage: 'home_hero', homeIntroImage: 'home_intro',
  homeLeadershipImages: 'home_leadership', programsAcademicsImage: 'programs_academics',
  programsHeroImage: 'programs_hero', studentsDistrictImages: 'students_districts',
  studentsHeroImage: 'students_hero',
};

const summary = {
  singletonsUpdated: 0, singletonsSkipped: 0, settingsUpdated: false,
  studentsInserted: 0, studentsUpdated: 0, postsUpserted: 0,
  eventsInserted: 0, eventsSkippedDuplicate: 0, imagesUploaded: 0, imagesReused: 0,
  skippedKeys: [], warnings: [], errors: [],
};
const warn = (m) => { summary.warnings.push(m); console.warn('WARN:', m); };
const fail = (m) => { summary.errors.push(m); console.error('ERROR:', m); };

function parseValue(v) {
  if (typeof v !== 'string') return v;
  try { return JSON.parse(v); } catch { return v; }
}
function isRecord(v) { return Boolean(v) && typeof v === 'object' && !Array.isArray(v); }

// --- data-URL images: upload once per unique hash, replace with public URL ---
const uploadCache = new Map();
const DATA_URL = /^data:(image\/(?:png|jpeg|gif|webp));base64,([A-Za-z0-9+/=\s]+)$/;
async function transformImages(value) {
  if (typeof value === 'string') {
    const m = value.match(DATA_URL);
    if (!m) return value;
    const [, mime, b64] = m;
    const buf = Buffer.from(b64.replace(/\s/g, ''), 'base64');
    const hash = createHash('sha256').update(buf).digest('hex');
    if (uploadCache.has(hash)) { summary.imagesReused++; return uploadCache.get(hash); }
    if (!apply) {
      summary.imagesUploaded++; // counts would-uploads in dry-run
      const placeholder = `https://placeholder.invalid/public-images/migrated/dry-run-${hash.slice(0, 8)}.${mime.split('/')[1]}`;
      uploadCache.set(hash, placeholder);
      return placeholder;
    }
    const ext = mime.split('/')[1].replace('jpeg', 'jpg');
    const path = `migrated/${randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from('public-images').upload(path, buf, { contentType: mime, upsert: false });
    if (error) throw new Error(`image upload failed (${path}): ${error.message}`);
    summary.imagesUploaded++;
    const publicUrl = supabase.storage.from('public-images').getPublicUrl(path).data.publicUrl;
    uploadCache.set(hash, publicUrl);
    return publicUrl;
  }
  if (Array.isArray(value)) {
    const out = [];
    for (const item of value) out.push(await transformImages(item));
    return out;
  }
  if (isRecord(value)) {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = await transformImages(v);
    return out;
  }
  return value;
}

// --- load export ---
const rawExport = JSON.parse(readFileSync(exportPath, 'utf8'));
const store = isRecord(rawExport.localStorage) ? rawExport.localStorage : rawExport;
const siteContent = parseValue(store.site_content);
const knownTopKeys = new Set(['site_content', 'tms_settings', 'tms_students', 'tms_posts', 'tms_events']);
for (const k of Object.keys(store)) {
  if (!knownTopKeys.has(k)) summary.skippedKeys.push(k);
}
console.log(`${apply ? 'APPLY' : 'DRY-RUN'} migration from ${exportPath}`);
console.log(`Top-level keys: ${Object.keys(store).join(', ') || '(none)'}`);

// --- singletons ---
if (isRecord(siteContent)) {
  const handled = new Set();
  for (const [entityKey, table] of Object.entries(ENTITY_TO_TABLE)) {
    const override = siteContent[entityKey];
    const presentExtras = Object.keys(IMAGE_EXTRA_TO_TABLE).filter((k) => IMAGE_EXTRA_TO_TABLE[k] === table && k in siteContent);
    for (const k of presentExtras) handled.add(k);
    if (override === undefined && presentExtras.length === 0) continue;
    handled.add(entityKey);

    try {
      const { data: existing, error: selError } = await supabase
        .from(table).select('translations, published_at').eq('slug', table).maybeSingle();
      if (selError) throw selError;
      const merged = { ...(existing?.translations ?? { en: {}, ne: {}, bo: {} }) };
      if (override !== undefined) {
        if (!isRecord(override)) { warn(`${entityKey}: override is not an object, skipped`); summary.singletonsSkipped++; continue; }
        const transformed = await transformImages(override);
        for (const lang of LOCALES) {
          if (isRecord(transformed[lang])) merged[lang] = { ...(merged[lang] ?? {}), ...transformed[lang] };
        }
        for (const [k, v] of Object.entries(transformed)) {
          if (!LOCALES.includes(k)) {
            merged._shared = { ...(merged._shared ?? {}), [k]: v };
          }
        }
      }
      for (const extraKey of presentExtras) {
        merged._shared = { ...(merged._shared ?? {}), [extraKey]: await transformImages(siteContent[extraKey]) };
      }
      if (apply) {
        const { error } = await supabase.from(table).upsert(
          { slug: table, status: 'published', translations: merged, published_at: existing?.published_at ?? new Date().toISOString() },
          { onConflict: 'slug' },
        );
        if (error) throw error;
      }
      summary.singletonsUpdated++;
      console.log(`${apply ? 'UPDATED' : 'WOULD UPDATE'} ${table} (${entityKey}${presentExtras.length ? ' +' + presentExtras.join('+') : ''})`);
    } catch (e) {
      fail(`${entityKey} -> ${table}: ${e.message}`);
      summary.singletonsSkipped++;
    }
  }
  for (const k of Object.keys(siteContent)) {
    if (!handled.has(k)) summary.skippedKeys.push(`site_content.${k}`);
  }
} else {
  warn('site_content missing/not an object — no singleton content to migrate');
}

// --- settings ---
const settingsIn = parseValue(store.tms_settings);
if (isRecord(settingsIn)) {
  const patch = { slug: 'site-settings' };
  const map = {
    schoolName: 'site_name', schoolAddress: 'school_address', contactEmail: 'contact_email',
    contactPhone: 'contact_phone', academicYear: 'academic_year', profilePhoto: 'logo_url',
    adminFirstName: 'admin_first_name', adminLastName: 'admin_last_name', adminDesignation: 'admin_designation',
  };
  for (const [from, to] of Object.entries(map)) {
    if (typeof settingsIn[from] === 'string') patch[to] = settingsIn[from];
  }
  if (apply) {
    const { error } = await supabase.from('settings').upsert(patch, { onConflict: 'slug' });
    if (error) fail(`tms_settings: ${error.message}`);
    else summary.settingsUpdated = true;
  } else {
    summary.settingsUpdated = true; // would-update
  }
  if (summary.settingsUpdated) console.log(`${apply ? 'UPDATED' : 'WOULD UPDATE'} settings`);
} else {
  warn('tms_settings missing — settings row left unchanged');
}

// --- students ---
const studentsIn = parseValue(store.tms_students);
if (Array.isArray(studentsIn)) {
  const dateOrNull = (v) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);
  for (const s of studentsIn) {
    try {
      const row = {
        locale: 'en', status: 'published',
        roll_no: String(s.rollNo ?? '').trim() || `LEGACY-${s.id ?? randomUUID()}`,
        full_name: String(s.name ?? 'Unknown'), class_level: String(s.class ?? ''),
        section: String(s.section ?? ''), date_of_birth: dateOrNull(s.dob),
        gender: String(s.gender ?? ''), parent_name: String(s.parentName ?? ''),
        parent_contact: String(s.parentContact ?? ''), address: String(s.address ?? ''),
        grade: String(s.grade ?? ''), admission_date: dateOrNull(s.admissionDate),
        avatar: String(s.avatar ?? ''),
      };
      const { data: existing } = await supabase.from('students').select('id').eq('roll_no', row.roll_no).is('deleted_at', null).maybeSingle();
      if (apply) {
        if (existing) {
          const { error } = await supabase.from('students').update(row).eq('id', existing.id);
          if (error) throw error;
          summary.studentsUpdated++;
        } else {
          const { error } = await supabase.from('students').insert(row);
          if (error) throw error;
          summary.studentsInserted++;
        }
      } else if (existing) {
        summary.studentsUpdated++;
      } else {
        summary.studentsInserted++;
      }
    } catch (e) {
      fail(`student ${s.rollNo ?? s.id}: ${e.message}`);
    }
  }
  console.log(`students: ${summary.studentsInserted} insert(s), ${summary.studentsUpdated} update(s)`);
} else {
  warn('tms_students missing/not an array — students skipped');
}

// --- posts ---
const postsIn = parseValue(store.tms_posts);
if (Array.isArray(postsIn)) {
  const TYPE_MAP = { events: 'events', notices: 'notices', achievements: 'achievements', updates: 'updates', announcements: 'announcements' };
  const STATUS_MAP = { published: 'published', draft: 'draft', review: 'archived' };
  const slugify = (t) => String(t).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'post';
  const batchSlugs = new Map();
  for (const p of postsIn) {
    try {
      const base = slugify(p.title ?? 'post');
      let slug = base;
      if (batchSlugs.has(slug) && batchSlugs.get(slug) !== String(p.title)) slug = `${base}-${p.id ?? randomUUID().slice(0, 8)}`;
      batchSlugs.set(slug, String(p.title));
      const status = STATUS_MAP[String(p.status ?? '').trim().toLowerCase()] ?? 'draft';
      const publishedAt = status === 'published' && typeof p.date === 'string' && /^\d{4}-\d{2}-\d{2}/.test(p.date)
        ? `${p.date.slice(0, 10)}T00:00:00Z` : null;
      const row = {
        slug, locale: 'en',
        post_type: TYPE_MAP[String(p.category ?? '').trim().toLowerCase()] ?? 'updates',
        category: String(p.category ?? ''), title: String(p.title ?? ''),
        excerpt: String(p.excerpt ?? ''), content: String(p.content ?? ''),
        author: String(p.author ?? ''), image_url: p.image ? await transformImages(String(p.image)) : null,
        views: Number.isFinite(p.views) ? p.views : 0,
        status, published_at: publishedAt,
      };
      if (apply) {
        const { error } = await supabase.from('posts').upsert(row, { onConflict: 'slug' });
        if (error) throw error;
      }
      summary.postsUpserted++;
    } catch (e) {
      fail(`post ${p.id ?? p.title}: ${e.message}`);
    }
  }
  console.log(`posts: ${summary.postsUpserted} upsert(s)`);
} else {
  warn('tms_posts missing/not an array — posts skipped');
}

// --- calendar events ---
const eventsIn = parseValue(store.tms_events);
if (Array.isArray(eventsIn)) {
  for (const ev of eventsIn) {
    try {
      const startsAt = typeof ev.date === 'string' && /^\d{4}-\d{2}-\d{2}/.test(ev.date) ? `${ev.date.slice(0, 10)}T00:00:00Z` : null;
      if (!startsAt || !ev.title) { warn(`event skipped (no title/date): ${JSON.stringify(ev).slice(0, 80)}`); continue; }
      const { data: dup } = await supabase.from('calendar_events').select('id').eq('title', String(ev.title)).eq('starts_at', startsAt).is('deleted_at', null).maybeSingle();
      if (dup) { summary.eventsSkippedDuplicate++; continue; }
      if (apply) {
        const { error } = await supabase.from('calendar_events').insert({
          locale: 'en', title: String(ev.title), description: String(ev.description ?? ''),
          starts_at: startsAt, ends_at: null, event_type: String(ev.type ?? 'event'),
          color: String(ev.color ?? ''), location: String(ev.location ?? ''), status: 'published',
        });
        if (error) throw error;
      }
      summary.eventsInserted++;
    } catch (e) {
      fail(`event ${ev.title ?? ev.id}: ${e.message}`);
    }
  }
  console.log(`calendar_events: ${summary.eventsInserted} insert(s), ${summary.eventsSkippedDuplicate} duplicate(s) skipped`);
} else {
  warn('tms_events missing/not an array — calendar_events skipped');
}

console.log('\n--- SUMMARY ---');
console.log(JSON.stringify(summary, null, 2));
console.log(apply ? 'APPLY mode: writes were performed.' : 'DRY-RUN mode: no writes performed. Re-run with --apply to insert.');
process.exit(summary.errors.length ? 1 : 0);
