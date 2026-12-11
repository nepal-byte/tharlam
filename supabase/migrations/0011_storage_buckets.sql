-- 0011_storage_buckets.sql (Pass 4)
-- Storage buckets for site imagery:
--   public-images  : world-readable via public URLs (hero/gallery/post images).
--   private-images : no public access; files reached only with signed URLs
--                    issued server-side or by an admin (no anon policy below).
-- Writes in BOTH buckets require an authenticated admin: storage.objects
-- policies check public.is_admin() (0008), i.e. a row in public.admins.
-- Buckets may also be created idempotently via the Storage API
-- (admin/scripts/create-buckets.mjs); the INSERT here reconciles settings
-- (public flag, size limit, MIME allowlist) on `supabase db push`.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
    ('public-images', 'public-images', true, 10485760,
     array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']),
    ('private-images', 'private-images', false, 10485760,
     array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'])
on conflict (id) do update
    set public = excluded.public,
        file_size_limit = excluded.file_size_limit,
        allowed_mime_types = excluded.allowed_mime_types;

-- Public bucket: anyone may read/list objects (public URLs work regardless;
-- this policy also allows listing through the API).
drop policy if exists "public-images public read" on storage.objects;
create policy "public-images public read" on storage.objects
    for select to public
    using (bucket_id = 'public-images');

-- Public bucket: only admins may write.
drop policy if exists "public-images admin write" on storage.objects;
create policy "public-images admin write" on storage.objects
    for all to authenticated
    using (bucket_id = 'public-images' and public.is_admin())
    with check (bucket_id = 'public-images' and public.is_admin());

-- Private bucket: admins only, for every operation. There is intentionally
-- NO anon/public policy, so private objects are unreachable without a
-- signed URL (or the secret key, which bypasses RLS server-side).
drop policy if exists "private-images admin all" on storage.objects;
create policy "private-images admin all" on storage.objects
    for all to authenticated
    using (bucket_id = 'private-images' and public.is_admin())
    with check (bucket_id = 'private-images' and public.is_admin());
