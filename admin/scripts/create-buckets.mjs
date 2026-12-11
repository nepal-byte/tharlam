// Pass 4: create the Storage buckets the site needs (idempotent).
//   public-images  (public)  — hero/gallery/post imagery served by URL
//   private-images (private) — signed-URL-only files
// Bucket *policies* live in supabase/migrations/0011_storage_buckets.sql
// (apply with `supabase db push`); this script only ensures the buckets exist
// via the Storage API using the server-side secret key. Re-running is safe:
// existing buckets are detected and left as-is (settings reconciled by 0011).
//
// Usage (from admin/):  node scripts/create-buckets.mjs
// Reads VITE_SUPABASE_URL from admin/.env.local and SUPABASE_SERVICE_ROLE_KEY
// from the repo-root .env.local (never the secret key via a VITE_* var).
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const here = dirname(fileURLToPath(import.meta.url));
const adminDir = dirname(here);
const repoRoot = dirname(adminDir);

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
if (!url || url.includes('placeholder')) {
  console.error('Missing/placeholder VITE_SUPABASE_URL in admin/.env.local');
  process.exit(1);
}
if (!serviceKey || serviceKey.includes('placeholder')) {
  console.error('Missing/placeholder SUPABASE_SERVICE_ROLE_KEY in repo-root .env.local');
  process.exit(1);
}

const BUCKETS = [
  {
    id: 'public-images',
    public: true,
    fileSizeLimit: 10485760,
    allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'],
  },
  {
    id: 'private-images',
    public: false,
    fileSizeLimit: 10485760,
    allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'],
  },
];

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const { data: existing, error: listError } = await supabase.storage.listBuckets();
if (listError) {
  console.error('Failed to list buckets:', listError.message);
  process.exit(1);
}
const have = new Set((existing ?? []).map((b) => b.id));

for (const bucket of BUCKETS) {
  if (have.has(bucket.id)) {
    console.log(`Bucket ${bucket.id} already exists (public=${bucket.public})`);
    continue;
  }
  const { error } = await supabase.storage.createBucket(bucket.id, bucket);
  if (error) {
    console.error(`Failed to create bucket ${bucket.id}:`, error.message);
    process.exit(1);
  }
  console.log(`Created bucket ${bucket.id} (public=${bucket.public})`);
}
console.log('Done. Apply storage policies with: supabase db push (migration 0011).');
