import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const ABOUT_CTA_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface AboutCtaText {
  title: string;
  description: string;
  button: string;
}

export interface AboutCtaOverride {
  title?: string;
  description?: string;
  button?: string;
}

export type AboutCtaOverrides = Partial<Record<ContentLang, AboutCtaOverride>>;

export const aboutCtaDefaults: Record<ContentLang, AboutCtaText> = {
  en: {
    title: 'Want to learn more?',
    description: "Visit our campus, meet our teachers, and discover how Tharlam Manjushree School can shape your child's future.",
    button: 'Contact Us',
  },
  ne: {
    title: 'अझ धेरै जान्न चाहनुहुन्छ?',
    description: 'हाम्रो क्याम्पसको भ्रमण गर्नुहोस्, हाम्रा शिक्षकहरूलाई भेट्नुहोस्, र थार्लम मञ्जुश्री विद्यालयले तपाईंको बच्चाको भविष्यलाई कसरी आकार दिन सक्छ भनेर पत्ता लगाउनुहोस्।',
    button: 'सम्पर्क गर्नुहोस्',
  },
  bo: {
    title: 'དེ་ལས་མང་བ་ཤེས་འདོད་ཡོད་པས།',
    description: 'ང་ཚོའི་སློབ་གྲྭར་བཀྲིན་ཕེབས་ཏེ་དགེ་རྒན་ཚོ་དང་འཕྲད་པ་དང་། ཐར་ལམ་མཉཛུཤྲཱི་སློབ་གྲྭས་ཁྱེད་ཀྱི་བྱིས་པའི་མ་འོངས་པར་ཇི་ལྟར་ཕན་པ་བཟོ་ཐུབ་པ་ཤེས་པར་བྱ།',
    button: 'ང་ཚོ་དང་འབྲེལ་བ་བྱོས།',
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): AboutCtaOverride {
  const result: AboutCtaOverride = {};
  (['title', 'description', 'button'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });
  return result;
}

export function getAboutCtaOverrides(): AboutCtaOverrides {
  const stored = readSiteContent().aboutCta;
  if (!isRecord(stored)) return {};

  const overrides: AboutCtaOverrides = {};
  ABOUT_CTA_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getAboutCtaText(lang: ContentLang): AboutCtaText {
  const defaults = aboutCtaDefaults[lang];
  const override = getAboutCtaOverrides()[lang];
  if (!override) return defaults;

  return {
    title: override.title ?? defaults.title,
    description: override.description ?? defaults.description,
    button: override.button ?? defaults.button,
  };
}

export function hasAboutCtaOverride(lang: ContentLang): boolean {
  return Object.keys(getAboutCtaOverrides()[lang] ?? {}).length > 0;
}

export function saveAboutCtaText(lang: ContentLang, text: AboutCtaText): boolean {
  const overrides = getAboutCtaOverrides();
  overrides[lang] = {
    title: text.title,
    description: text.description,
    button: text.button,
  };
  return writeSiteContent({ ...readSiteContent(), aboutCta: overrides });
}

export function resetAboutCtaText(lang: ContentLang): boolean {
  const overrides = getAboutCtaOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.aboutCta;
  else siteContent.aboutCta = overrides;
  return writeSiteContent(siteContent);
}