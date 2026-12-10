import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const ABOUT_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface AboutHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  imageLabel: string;
}

export interface AboutHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  body?: string;
  imageLabel?: string;
}

export type AboutHeroOverrides = Partial<Record<ContentLang, AboutHeroOverride>>;

export const aboutHeroDefaults: Record<ContentLang, AboutHeroText> = {
  en: {
    eyebrow: 'About Us',
    title1: 'Our Story &',
    title2: 'Mission',
    body: 'Tharlam Manjushree Community School is a unique educational center nestled within the peaceful grounds of historic Tharlam Monastery in Boudha-6, Kathmandu.',
    imageLabel: 'School Campus',
  },
  ne: {
    eyebrow: 'हाम्रोबारे',
    title1: 'हाम्रो कथा र',
    title2: 'लक्ष्य',
    body: 'थार्लम मञ्जुश्री सामुदायिक विद्यालय काठमाडौंको बौद्ध-६ मा रहेको ऐतिहासिक थार्लम गुम्बाको शान्त परिसरभित्र अवस्थित एउटा अद्वितीय शैक्षिक केन्द्र हो।',
    imageLabel: 'विद्यालय परिसर',
  },
  bo: {
    eyebrow: 'ང་ཚོའི་སྐོར།',
    title1: 'ང་ཚོའི་ལོ་རྒྱུས་དང་',
    title2: 'དམིགས་ཡུལ།',
    body: 'ཐར་ལམ་མཉཛུཤྲཱི་སྤྱི་ཚོགས་སློབ་གྲྭ་ནི་ཁ་ཐི་མ་ན་དུ་བོད་ནཐ་སྟེང་༦པར་གནས་པའི་ལོ་རྒྱུས་ལྡན་པའི་ཐར་ལམ་དགོན་པའི་ཞི་བདེའི་ཁོར་ཡུག་ནང་དུ་གནས་པའི་ཁྱད་ཆོས་ལྡན་པའི་ཤེས་ཡོན་ལྟེ་གནས་ཤིག་ཡིན།',
    imageLabel: 'སློབ་གྲྭའི་ཁོར་ཡུག',
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): AboutHeroOverride {
  const result: AboutHeroOverride = {};
  (['eyebrow', 'title1', 'title2', 'body', 'imageLabel'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });
  return result;
}

export function getAboutHeroOverrides(): AboutHeroOverrides {
  const stored = readSiteContent().aboutHero;
  if (!isRecord(stored)) return {};

  const overrides: AboutHeroOverrides = {};
  ABOUT_HERO_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getAboutHeroText(lang: ContentLang): AboutHeroText {
  const defaults = aboutHeroDefaults[lang];
  const override = getAboutHeroOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    body: override.body ?? defaults.body,
    imageLabel: override.imageLabel ?? defaults.imageLabel,
  };
}

export function hasAboutHeroOverride(lang: ContentLang): boolean {
  return Object.keys(getAboutHeroOverrides()[lang] ?? {}).length > 0;
}

export function saveAboutHeroText(lang: ContentLang, text: AboutHeroText): boolean {
  const overrides = getAboutHeroOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    body: text.body,
    imageLabel: text.imageLabel,
  };
  return writeSiteContent({ ...readSiteContent(), aboutHero: overrides });
}

export function resetAboutHeroText(lang: ContentLang): boolean {
  const overrides = getAboutHeroOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.aboutHero;
  else siteContent.aboutHero = overrides;
  return writeSiteContent(siteContent);
}

// ─────────────────────────────────────────────────────────────────────────────
// About Hero Image (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/;

export function getAboutHeroImage(): string | null {
  const stored = readSiteContent().aboutHeroImage;
  return typeof stored === 'string' && IMAGE_DATA_URL.test(stored) ? stored : null;
}

export function saveAboutHeroImage(dataUrl: string): boolean {
  if (!IMAGE_DATA_URL.test(dataUrl)) return false;
  return writeSiteContent({ ...readSiteContent(), aboutHeroImage: dataUrl });
}

export function resetAboutHeroImage(): boolean {
  const siteContent = readSiteContent();
  delete siteContent.aboutHeroImage;
  return writeSiteContent(siteContent);
}