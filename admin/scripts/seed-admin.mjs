// Pass 3: create the first Supabase Auth admin user + public.admins row.
//
// Why the Auth Admin API instead of raw SQL into auth.users: GoTrue needs an
// encrypted_password plus matching identity/instance records; creating the user
// through auth.admin.createUser produces all of that correctly. This script is
// idempotent: if the user already exists it reuses it and re-upserts the row.
//
// Usage (from the admin/ directory, after env files hold real values):
//   SEED_ADMIN_EMAIL=admin@tharlammj.edu.np SEED_ADMIN_PASSWORD=<password> node scripts/seed-admin.mjs
// On Windows PowerShell:
//   $env:SEED_ADMIN_EMAIL="admin@tharlammj.edu.np"; $env:SEED_ADMIN_PASSWORD="<password>"; node scripts\seed-admin.mjs
//
// Reads VITE_SUPABASE_URL/VITE_SUPABASE_ANON_KEY from ../.env.local next to this
// script's parent (admin/.env.local) and SUPABASE_SERVICE_ROLE_KEY from the repo
// root .env.local. The service/secret key is server-only — never a VITE_* var.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const here = dirname(fileURLToPath(import.meta.url)); // admin/scripts
const adminDir = dirname(here); // admin/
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

const appEnv = readEnv(join(adminDir, '.env.local'));
const rootEnv = readEnv(join(repoRoot, '.env.local'));
const url = process.env.VITE_SUPABASE_URL || appEnv.VITE_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || rootEnv.SUPABASE_SERVICE_ROLE_KEY;
const email = (process.env.SEED_ADMIN_EMAIL || 'admin@tharlammj.edu.np').trim().toLowerCase();
const password = process.env.SEED_ADMIN_PASSWORD || '';

if (!url || url.includes('placeholder')) {
  console.error('Missing/placeholder VITE_SUPABASE_URL in admin/.env.local');
  process.exit(1);
}
if (!serviceKey || serviceKey.includes('placeholder')) {
  console.error('Missing/placeholder SUPABASE_SERVICE_ROLE_KEY in repo-root .env.local');
  process.exit(1);
}
if (!password || password.length < 6) {
  console.error('Set SEED_ADMIN_PASSWORD (at least 6 characters) before running.');
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

let userId;
const { data: created, error: createError } = await supabase.auth.admin.createUser({
  email,
  password,
  email_confirm: true,
  user_metadata: { role: 'admin' },
});
if (created?.user) {
  userId = created.user.id;
  console.log(`Created auth user ${email} (${userId})`);
} else if (createError && /already.*registered|already exists/i.test(createError.message)) {
  const { data: list, error: listError } = await supabase.auth.admin.listUsers();
  if (listError) {
    console.error('Failed to list users:', listError.message);
    process.exit(1);
  }
  const existing = list.users.find((u) => u.email?.toLowerCase() === email);
  if (!existing) {
    console.error('User exists per create error but was not found via listUsers:', createError.message);
    process.exit(1);
  }
  userId = existing.id;
  console.log(`Auth user ${email} already exists (${userId}); reusing it (password unchanged)`);
} else {
  console.error('Failed to create user:', createError?.message);
  process.exit(1);
}

const { error: adminsError } = await supabase
  .from('admins')
  .upsert({ user_id: userId, email, is_active: true }, { onConflict: 'user_id' });
if (adminsError) {
  console.error('Failed to upsert public.admins row:', adminsError.message);
  process.exit(1);
}
console.log('Upserted public.admins row (is_active=true)');

// Verify the credentials actually sign in (same call the Login page makes).
const { data: sessionData, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
if (signInError || !sessionData.session) {
  console.error('Sign-in verification FAILED:', signInError?.message);
  process.exit(1);
}
console.log('Sign-in verification PASS (session issued)');
await supabase.auth.signOut();
console.log(`Done. Log in at the admin UI with ${email} and the SEED_ADMIN_PASSWORD you set.`);
