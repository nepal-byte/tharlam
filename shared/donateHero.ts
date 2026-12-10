import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const DONATE_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface DonateHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  imageLabel: string;
}

export interface DonateHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  body?: string;
  imageLabel?: string;
}

export type DonateHeroOverrides = Partial<Record<ContentLang, DonateHeroOverride>>;

export const donateHeroDefaults: Record<ContentLang, DonateHeroText> = {
  en: {
    eyebrow: 'Donate & Support',
    title1: 'Support the future',
    title2: 'of our students.',
    body: 'Your generous contribution helps us provide quality education, maintain our facilities, and support students from all backgrounds in their educational journey.',
    imageLabel: 'Students Learning',
  },
  ne: {
    eyebrow: 'दान गर्नुहोस् र समर्थन गर्नुहोस्',
    title1: 'हाम्रा विद्यार्थीहरूको',
    title2: 'भविष्यलाई समर्थन गर्नुहोस्।',
    body: 'तपाईंको उदार योगदानले हामीलाई गुणस्तरीय शिक्षा प्रदान गर्न, हाम्रा सुविधाहरू कायम राख्न, र सबै पृष्ठभूमिका विद्यार्थीहरूलाई उनीहरूको शैक्षिक यात्रामा समर्थन गर्न मद्दत गर्दछ।',
    imageLabel: 'विद्यार्थीहरू सिक्दै',
  },
  bo: {
    eyebrow: 'སྦྱིན་པ་དང་རྒྱབ་སྐྱོར།',
    title1: 'ང་ཚོའི་སློབ་མ་ཚོའི་',
    title2: 'མ་འོངས་པར་རྒྱབ་སྐྱོར་གནང་།',
    body: 'ཁྱེད་ཀྱི་སྦྱིན་པ་ཆེན་པོས་ང་ཚོར་སྤུན་ཟླའི་ཤེས་ཡོན་མཁོ་སྤྲོད་བྱེད་པ་དང་། ང་ཚོའི་སྒྲིག་གཞི་ཚོ་སྲུང་སྐྱོབ་བྱེད་པ། རྒྱབ་ལྗོངས་སྣ་ཚོགས་ཀྱི་སློབ་མ་ཚོའི་ཤེས་ཡོན་གྱི་འགྲུལ་བཞུད་ལ་རྒྱབ་སྐྱོར་བྱེད་པར་རོགས་རམ་བྱེད།',
    imageLabel: 'སློབ་མ་ཚོ་སློབ་སྦྱོང་བྱེད་བཞིན་པ།',
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): DonateHeroOverride {
  const result: DonateHeroOverride = {};
  (['eyebrow', 'title1', 'title2', 'body', 'imageLabel'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });
  return result;
}

export function getDonateHeroOverrides(): DonateHeroOverrides {
  const stored = readSiteContent().donateHero;
  if (!isRecord(stored)) return {};

  const overrides: DonateHeroOverrides = {};
  DONATE_HERO_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getDonateHeroText(lang: ContentLang): DonateHeroText {
  const defaults = donateHeroDefaults[lang];
  const override = getDonateHeroOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    body: override.body ?? defaults.body,
    imageLabel: override.imageLabel ?? defaults.imageLabel,
  };
}

export function hasDonateHeroOverride(lang: ContentLang): boolean {
  return Object.keys(getDonateHeroOverrides()[lang] ?? {}).length > 0;
}

export function saveDonateHeroText(lang: ContentLang, text: DonateHeroText): boolean {
  const overrides = getDonateHeroOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    body: text.body,
    imageLabel: text.imageLabel,
  };
  return writeSiteContent({ ...readSiteContent(), donateHero: overrides });
}

export function resetDonateHeroText(lang: ContentLang): boolean {
  const overrides = getDonateHeroOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.donateHero;
  else siteContent.donateHero = overrides;
  return writeSiteContent(siteContent);
}

// ─────────────────────────────────────────────────────────────────────────────
// Donate Hero Image (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/;

export function getDonateHeroImage(): string | null {
  const stored = readSiteContent().donateHeroImage;
  return typeof stored === 'string' && IMAGE_DATA_URL.test(stored) ? stored : null;
}

export function saveDonateHeroImage(dataUrl: string): boolean {
  if (!IMAGE_DATA_URL.test(dataUrl)) return false;
  return writeSiteContent({ ...readSiteContent(), donateHeroImage: dataUrl });
}

export function resetDonateHeroImage(): boolean {
  const siteContent = readSiteContent();
  delete siteContent.donateHeroImage;
  return writeSiteContent(siteContent);
}