import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const CONTACT_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface ContactHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
}

export interface ContactHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  body?: string;
}

export type ContactHeroOverrides = Partial<Record<ContentLang, ContactHeroOverride>>;

export const contactHeroDefaults: Record<ContentLang, ContactHeroText> = {
  en: {
    eyebrow: 'Contact Us',
    title1: 'Get in touch',
    title2: 'with us.',
    body: "Have questions about admissions, programs, or visiting our campus? We're here to help and would love to hear from you.",
  },
  ne: {
    eyebrow: 'सम्पर्क गर्नुहोस्',
    title1: 'हामीसँग',
    title2: 'सम्पर्क गर्नुहोस्।',
    body: 'भर्ना, कार्यक्रम वा हाम्रो क्याम्पसको भ्रमणको बारेमा प्रश्नहरू छन्? हामी यहाँ मद्दत गर्न र तपाईंबाट सुन्न चाहन्छौं।',
  },
  bo: {
    eyebrow: 'འབྲེལ་བ་གནང་།',
    title1: 'ང་ཚོ་དང་མཉམ་དུ་',
    title2: 'འབྲེལ་བ་གནང་།',
    body: 'ཐོ་འགོད་དང་། ལས་རིམ། ང་ཚོའི་སློབ་གྲྭར་བསྐྱོད་ཞུ་བཅས་ཀྱི་སྐོར་ལ་དྲི་བ་ཡོད་པས། ང་ཚོ་ནི་རོགས་རམ་བྱེད་པ་དང་ཁྱེད་ཀྱི་གནས་ཚུལ་ཐོབ་འདོད་ཡོད།',
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): ContactHeroOverride {
  const result: ContactHeroOverride = {};
  (['eyebrow', 'title1', 'title2', 'body'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });
  return result;
}

export function getContactHeroOverrides(): ContactHeroOverrides {
  const stored = readSiteContent().contactHero;
  if (!isRecord(stored)) return {};

  const overrides: ContactHeroOverrides = {};
  CONTACT_HERO_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getContactHeroText(lang: ContentLang): ContactHeroText {
  const defaults = contactHeroDefaults[lang];
  const override = getContactHeroOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    body: override.body ?? defaults.body,
  };
}

export function hasContactHeroOverride(lang: ContentLang): boolean {
  return Object.keys(getContactHeroOverrides()[lang] ?? {}).length > 0;
}

export function saveContactHeroText(lang: ContentLang, text: ContactHeroText): boolean {
  const overrides = getContactHeroOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    body: text.body,
  };
  return writeSiteContent({ ...readSiteContent(), contactHero: overrides });
}

export function resetContactHeroText(lang: ContentLang): boolean {
  const overrides = getContactHeroOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.contactHero;
  else siteContent.contactHero = overrides;
  return writeSiteContent(siteContent);
}