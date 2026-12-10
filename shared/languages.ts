// tharlam-school/shared/languages.ts
// This file must NOT import anything. It is the one place the language list lives,
// so the translation files and the shared content files never import each other in a loop.

export type ContentLang = 'en' | 'ne' | 'bo';

export const CONTENT_LANGUAGES: { id: ContentLang; label: string; native: string }[] = [
  { id: 'en', label: 'English', native: 'English' },
  { id: 'ne', label: 'Nepali', native: 'नेपाली' },
  { id: 'bo', label: 'Tibetan', native: 'བོད་སྐད།' },
];