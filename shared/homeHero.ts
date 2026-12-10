import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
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

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

function pickText(value: Record<string, unknown>): Partial<HomeHeroText> {
  const result: Partial<HomeHeroText> = {};
  (Object.keys(homeHeroDefaults.en) as HomeHeroField[]).forEach((field) => {
    if (typeof value[field] === 'string') result[field] = value[field] as string;
  });
  return result;
}

export function getHomeHeroOverrides(): HomeHeroOverrides {
  const stored = readSiteContent().homeHero;
  if (!isRecord(stored)) return {};

  const overrides: HomeHeroOverrides = {};
  HOME_HERO_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickText(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getHomeHeroText(lang: ContentLang): HomeHeroText {
  return { ...homeHeroDefaults[lang], ...(getHomeHeroOverrides()[lang] ?? {}) };
}

export function hasHomeHeroOverride(lang: ContentLang): boolean {
  return Object.keys(getHomeHeroOverrides()[lang] ?? {}).length > 0;
}

export function saveHomeHeroText(lang: ContentLang, text: HomeHeroText): boolean {
  const overrides = getHomeHeroOverrides();
  overrides[lang] = { ...text };
  return writeSiteContent({ ...readSiteContent(), homeHero: overrides });
}

export function resetHomeHeroText(lang: ContentLang): boolean {
  const overrides = getHomeHeroOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.homeHero;
  else siteContent.homeHero = overrides;
  return writeSiteContent(siteContent);
}

// ─────────────────────────────────────────────────────────────────────────────
// Hero photo — shared by all languages
// ─────────────────────────────────────────────────────────────────────────────

const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/;

export function getHomeHeroImage(): string | null {
  const stored = readSiteContent().homeHeroImage;
  return typeof stored === 'string' && IMAGE_DATA_URL.test(stored) ? stored : null;
}

export function saveHomeHeroImage(dataUrl: string): boolean {
  if (!IMAGE_DATA_URL.test(dataUrl)) return false;
  return writeSiteContent({ ...readSiteContent(), homeHeroImage: dataUrl });
}

export function resetHomeHeroImage(): boolean {
  const siteContent = readSiteContent();
  delete siteContent.homeHeroImage;
  return writeSiteContent(siteContent);
}