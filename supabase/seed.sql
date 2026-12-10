-- seed.sql -- run by `supabase db reset` after all migrations.
-- One row per singleton (status='published' so the anon RLS policy in 0008 can
-- read it) whose `translations` JSONB has the exact shape of that entity's *Text
-- type in shared/ for each locale, with empty-string/empty-array/empty-object
-- defaults. Real content values are migrated in a later pass; this seed proves
-- the schema/RLS and gives every later pass a valid starting row. Inserts are
-- ON CONFLICT DO NOTHING on slug so re-running the seed is harmless.
-- No admins row is seeded (auth seeding is Pass 3) and no posts/students/events
-- are seeded (collections start empty).

insert into public.settings (slug, site_name, default_locale, supported_locales)
values ('site-settings', 'Tharlam School', 'en', '{en,ne,bo}')
on conflict (slug) do nothing;

insert into public.about_cta (slug, status, translations, published_at)
values ('about_cta', 'published', '{"en":{"title":"","description":"","button":""},"ne":{"title":"","description":"","button":""},"bo":{"title":"","description":"","button":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.about_guidance (slug, status, translations, published_at)
values ('about_guidance', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","items":[]},"ne":{"eyebrow":"","title1":"","title2":"","items":[]},"bo":{"eyebrow":"","title1":"","title2":"","items":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.about_hero (slug, status, translations, published_at)
values ('about_hero', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""},"ne":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""},"bo":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.about_roots (slug, status, translations, published_at)
values ('about_roots', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","imageLabel":"","imageCaption":"","milestones":[]},"ne":{"eyebrow":"","title1":"","title2":"","imageLabel":"","imageCaption":"","milestones":[]},"bo":{"eyebrow":"","title1":"","title2":"","imageLabel":"","imageCaption":"","milestones":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.about_what_we_do (slug, status, translations, published_at)
values ('about_what_we_do', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","body":"","pillars":[]},"ne":{"eyebrow":"","title1":"","title2":"","body":"","pillars":[]},"bo":{"eyebrow":"","title1":"","title2":"","body":"","pillars":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.about_who_we_are (slug, status, translations, published_at)
values ('about_who_we_are', 'published', '{"en":{"eyebrow":"","title":"","p1":"","p2":"","p3":"","imageLabel":""},"ne":{"eyebrow":"","title":"","p1":"","p2":"","p3":"","imageLabel":""},"bo":{"eyebrow":"","title":"","p1":"","p2":"","p3":"","imageLabel":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.admission_form (slug, status, translations, published_at)
values ('admission_form', 'published', '{"en":{"eyebrow":"","title":"","successTitle":"","successBody":"","formLabels":{"studentName":"","age":"","grade":"","parentName":"","email":"","phone":""},"formPlaceholders":{"studentName":"","age":"","grade":"","parentName":"","email":"","phone":""},"grades":{},"btnSubmit":"","faqTitle":"","faqItems":[]},"ne":{"eyebrow":"","title":"","successTitle":"","successBody":"","formLabels":{"studentName":"","age":"","grade":"","parentName":"","email":"","phone":""},"formPlaceholders":{"studentName":"","age":"","grade":"","parentName":"","email":"","phone":""},"grades":{},"btnSubmit":"","faqTitle":"","faqItems":[]},"bo":{"eyebrow":"","title":"","successTitle":"","successBody":"","formLabels":{"studentName":"","age":"","grade":"","parentName":"","email":"","phone":""},"formPlaceholders":{"studentName":"","age":"","grade":"","parentName":"","email":"","phone":""},"grades":{},"btnSubmit":"","faqTitle":"","faqItems":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.admission_hero (slug, status, translations, published_at)
values ('admission_hero', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""},"ne":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""},"bo":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.contact_hero (slug, status, translations, published_at)
values ('contact_hero', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","body":""},"ne":{"eyebrow":"","title1":"","title2":"","body":""},"bo":{"eyebrow":"","title1":"","title2":"","body":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.contact_info_form (slug, status, translations, published_at)
values ('contact_info_form', 'published', '{"en":{"info":{"eyebrow":"","title":"","addressTitle":"","addressBody":"","phoneTitle":"","phoneBody":"","emailTitle":"","emailBody":"","hoursTitle":"","hoursBody":""},"form":{"eyebrow":"","title":"","successTitle":"","successBody":"","labels":{"name":"","email":"","subject":"","message":""},"placeholders":{"name":"","email":"","subject":"","message":""},"subjects":{},"btnSubmit":"","messageCount":"","deleteMessage":""}},"ne":{"info":{"eyebrow":"","title":"","addressTitle":"","addressBody":"","phoneTitle":"","phoneBody":"","emailTitle":"","emailBody":"","hoursTitle":"","hoursBody":""},"form":{"eyebrow":"","title":"","successTitle":"","successBody":"","labels":{"name":"","email":"","subject":"","message":""},"placeholders":{"name":"","email":"","subject":"","message":""},"subjects":{},"btnSubmit":"","messageCount":"","deleteMessage":""}},"bo":{"info":{"eyebrow":"","title":"","addressTitle":"","addressBody":"","phoneTitle":"","phoneBody":"","emailTitle":"","emailBody":"","hoursTitle":"","hoursBody":""},"form":{"eyebrow":"","title":"","successTitle":"","successBody":"","labels":{"name":"","email":"","subject":"","message":""},"placeholders":{"name":"","email":"","subject":"","message":""},"subjects":{},"btnSubmit":"","messageCount":"","deleteMessage":""}}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.donate_bank (slug, status, translations, published_at)
values ('donate_bank', 'published', '{"en":{"eyebrow":"","title":"","localTab":{"title":"","subtitle":""},"internationalTab":{"title":"","subtitle":""},"localTitle":"","internationalTitle":"","copyBtn":"","copiedBtn":"","labels":{"bankName":"","accountName":"","accountNumber":"","branchName":"","swift":""},"localBank":{"bankName":"","accountName":"","accountNumber":"","branchName":""},"internationalBank":{"bankName":"","accountName":"","accountNumber":"","swift":""}},"ne":{"eyebrow":"","title":"","localTab":{"title":"","subtitle":""},"internationalTab":{"title":"","subtitle":""},"localTitle":"","internationalTitle":"","copyBtn":"","copiedBtn":"","labels":{"bankName":"","accountName":"","accountNumber":"","branchName":"","swift":""},"localBank":{"bankName":"","accountName":"","accountNumber":"","branchName":""},"internationalBank":{"bankName":"","accountName":"","accountNumber":"","swift":""}},"bo":{"eyebrow":"","title":"","localTab":{"title":"","subtitle":""},"internationalTab":{"title":"","subtitle":""},"localTitle":"","internationalTitle":"","copyBtn":"","copiedBtn":"","labels":{"bankName":"","accountName":"","accountNumber":"","branchName":"","swift":""},"localBank":{"bankName":"","accountName":"","accountNumber":"","branchName":""},"internationalBank":{"bankName":"","accountName":"","accountNumber":"","swift":""}}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.donate_cta (slug, status, translations, published_at)
values ('donate_cta', 'published', '{"en":{"title":"","body":"","btn":""},"ne":{"title":"","body":"","btn":""},"bo":{"title":"","body":"","btn":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.donate_hero (slug, status, translations, published_at)
values ('donate_hero', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""},"ne":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""},"bo":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.donate_why (slug, status, translations, published_at)
values ('donate_why', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","cards":[]},"ne":{"eyebrow":"","title1":"","title2":"","cards":[]},"bo":{"eyebrow":"","title1":"","title2":"","cards":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.expenses (slug, status, translations, published_at)
values ('expenses', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","intro":"","stats":[],"coveredTitle":"","coveredItems":[]},"ne":{"eyebrow":"","title1":"","title2":"","intro":"","stats":[],"coveredTitle":"","coveredItems":[]},"bo":{"eyebrow":"","title1":"","title2":"","intro":"","stats":[],"coveredTitle":"","coveredItems":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.gallery (slug, status, translations, published_at)
values ('gallery', 'published', '{"en":{"hero":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""},"categories":{},"items":[]},"ne":{"hero":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""},"categories":{},"items":[]},"bo":{"hero":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""},"categories":{},"items":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.home_cta (slug, status, translations, published_at)
values ('home_cta', 'published', '{"en":{"title1":"","title2":"","body":"","btn":""},"ne":{"title1":"","title2":"","body":"","btn":""},"bo":{"title1":"","title2":"","body":"","btn":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.home_foundation (slug, status, translations, published_at)
values ('home_foundation', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","imageLabel":"","imageUrl":"","foundationItems":[],"coreValues":[]},"ne":{"eyebrow":"","title1":"","title2":"","imageLabel":"","imageUrl":"","foundationItems":[],"coreValues":[]},"bo":{"eyebrow":"","title1":"","title2":"","imageLabel":"","imageUrl":"","foundationItems":[],"coreValues":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.home_graduates (slug, status, translations, published_at)
values ('home_graduates', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","intro":"","stat1Value":"","stat1Label":"","stat2Value":"","stat2Label":"","quote":"","quoteAttribution":""},"ne":{"eyebrow":"","title1":"","title2":"","intro":"","stat1Value":"","stat1Label":"","stat2Value":"","stat2Label":"","quote":"","quoteAttribution":""},"bo":{"eyebrow":"","title1":"","title2":"","intro":"","stat1Value":"","stat1Label":"","stat2Value":"","stat2Label":"","quote":"","quoteAttribution":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.home_hero (slug, status, translations, published_at)
values ('home_hero', 'published', '{"en":{"imageLabel":""},"ne":{"imageLabel":""},"bo":{"imageLabel":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.home_hero_text (slug, status, translations, published_at)
values ('home_hero_text', 'published', '{"en":{"applyLabel":"","exploreLabel":"","stats":[]},"ne":{"applyLabel":"","exploreLabel":"","stats":[]},"bo":{"applyLabel":"","exploreLabel":"","stats":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.home_intro (slug, status, translations, published_at)
values ('home_intro', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","p1":"","p2":"","quote":"","p3":"","btnMore":"","imageLabel":""},"ne":{"eyebrow":"","title1":"","title2":"","p1":"","p2":"","quote":"","p3":"","btnMore":"","imageLabel":""},"bo":{"eyebrow":"","title1":"","title2":"","p1":"","p2":"","quote":"","p3":"","btnMore":"","imageLabel":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.home_leadership (slug, status, translations, published_at)
values ('home_leadership', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","leaders":[]},"ne":{"eyebrow":"","title1":"","title2":"","leaders":[]},"bo":{"eyebrow":"","title1":"","title2":"","leaders":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.programs_academics (slug, status, translations, published_at)
values ('programs_academics', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","imageLabel":"","alignmentTitle":"","alignmentBody":"","subjectsTitle":"","subjectsIntro":"","subjectsItems":[],"teachingTitle":"","teachingBody":""},"ne":{"eyebrow":"","title1":"","title2":"","imageLabel":"","alignmentTitle":"","alignmentBody":"","subjectsTitle":"","subjectsIntro":"","subjectsItems":[],"teachingTitle":"","teachingBody":""},"bo":{"eyebrow":"","title1":"","title2":"","imageLabel":"","alignmentTitle":"","alignmentBody":"","subjectsTitle":"","subjectsIntro":"","subjectsItems":[],"teachingTitle":"","teachingBody":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.programs_grade_levels (slug, status, translations, published_at)
values ('programs_grade_levels', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","levels":[]},"ne":{"eyebrow":"","title1":"","title2":"","levels":[]},"bo":{"eyebrow":"","title1":"","title2":"","levels":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.programs_hero (slug, status, translations, published_at)
values ('programs_hero', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""},"ne":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""},"bo":{"eyebrow":"","title1":"","title2":"","body":"","imageLabel":""}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.students_districts (slug, status, translations, published_at)
values ('students_districts', 'published', '{"en":{"title":"","items":[]},"ne":{"title":"","items":[]},"bo":{"title":"","items":[]}}'::jsonb, now())
on conflict (slug) do nothing;

insert into public.students_hero (slug, status, translations, published_at)
values ('students_hero', 'published', '{"en":{"eyebrow":"","title1":"","title2":"","p1":"","p2":"","imageLabel":""},"ne":{"eyebrow":"","title1":"","title2":"","p1":"","p2":"","imageLabel":""},"bo":{"eyebrow":"","title1":"","title2":"","p1":"","p2":"","imageLabel":""}}'::jsonb, now())
on conflict (slug) do nothing;

