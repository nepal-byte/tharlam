import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export type { ContentLang };

export const HOME_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

/** The photo shown when no photo has been uploaded in the admin. */
export const HOME_HERO_DEFAULT_IMAGE = '/private-images/photo1.jpg';

export type HomeHeroField = 'imageLabel';

export type HomeHeroText = Record<HomeHeroField, string>;
export type HomeHeroOverrides = Partial<Record<ContentLang, Partial<HomeHeroText>>>;

export const homeHeroDefaults: Record<ContentLang, HomeHeroText> = {
  en: { imageLabel: 'School Campus' },
  ne: { imageLabel: 'विद्यालय परिसर' },
  bo: { imageLabel: 'སློབ་གྲྭའི་ར་བ།' },
};







// ─────────────────────────────────────────────────────────────────────────────
// Hero photo — shared by all languages
// ─────────────────────────────────────────────────────────────────────────────
