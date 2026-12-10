-- 0002_enums.sql
--
-- Decision: draft/publish state is a `content_status` ENUM ('draft','published','archived')
-- plus a nullable `published_at` timestamp on content tables, rather than a boolean.
-- Rationale: the current admin already distinguishes draft vs published posts
-- (shared/schoolData.ts SchoolPost.status is 'Published' | 'Draft' | 'Review', where
-- 'Review' has no public equivalent); an enum + archived state preserves that workflow,
-- and published_at records when a row went live instead of overloading updated_at.
-- Later passes map legacy values as: Published -> published, Draft -> draft, Review -> archived.
--
-- Decision: one `locale` ENUM ('en','ne','bo') mirrors ContentLang in
-- shared/languages.ts (CONTENT_LANGUAGES). Singletons store all three locales in a
-- translations JSONB (see 0004); collections carry this enum as a per-row column
-- (see 0005). Keeping it an enum (not free text) makes invalid locales unrepresentable.

create type public.content_status as enum ('draft', 'published', 'archived');

create type public.locale as enum ('en', 'ne', 'bo');

-- Values mirror SCHOOL_POST_CATEGORIES in shared/schoolData.ts, snake_cased:
-- 'Events' -> events, 'Notices' -> notices, 'Achievements' -> achievements,
-- 'Updates' -> updates, 'Announcements' -> announcements.
create type public.post_type as enum ('events', 'notices', 'achievements', 'updates', 'announcements');

create type public.media_kind as enum ('image', 'video', 'audio', 'document');
