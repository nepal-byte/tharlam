-- 0015_increment_post_views.sql (Batch D2)
-- Atomic post-view counter. Replaces the client-side read-then-write in
-- admin/src/lib/contentDb.ts (incrementPostViews), which lost increments
-- whenever two viewers raced: both read views=N, both wrote N+1.
-- SECURITY DEFINER so anon/authenticated callers can bump the counter
-- without SELECT/UPDATE grants on posts (RLS would otherwise hide the row
-- or reject the write); search_path is pinned for safety. The single
-- UPDATE ... SET views = views + 1 is atomic under the row lock, and the
-- check constraint from 0005 (views >= 0) still applies.

create or replace function public.increment_post_views(post_slug text)
returns void
language sql
security definer
set search_path = public, pg_temp
as $$
    update public.posts
    set views = views + 1
    where slug = post_slug;
$$;

grant execute on function public.increment_post_views(text) to anon, authenticated;
