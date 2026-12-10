import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const HOME_CTA_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface HomeCtaText {
  title1: string;
  title2: string;
  body: string;
  btn: string;
}

export interface HomeCtaOverride {
  title1?: string;
  title2?: string;
  body?: string;
  btn?: string;
}

export type HomeCtaOverrides = Partial<Record<ContentLang, HomeCtaOverride>>;

export const homeCtaDefaults: Record<ContentLang, HomeCtaText> = {
  en: {
    title1: 'Begin your',
    title2: 'journey with us.',
    body: 'Join our community of learners and discover the path of wisdom, compassion, and academic excellence.',
    btn: 'Apply for Admission',
  },
  ne: {
    title1: 'तपाईंको यात्रा',
    title2: 'हामीसँग सुरु गर्नुहोस्।',
    body: 'हाम्रो सिकाइ समुदायमा सामेल हुनुहोस् र ज्ञान, करुणा र शैक्षिक उत्कृष्टताको मार्ग पत्ता लगाउनुहोस्।',
    btn: 'भर्नाका लागि आवेदन दिनुहोस्',
  },
  bo: {
    title1: 'ཁྱེད་ཀྱི་འགྲུལ་བཞུད་',
    title2: 'ང་ཚོ་དང་མཉམ་དུ་འགོ་འཛུགས།',
    body: 'ང་ཚོའི་སློབ་སྦྱོང་གི་སྤྱི་ཚོགས་ལ་མཉམ་ཞུགས་གནང་ཞིང་། ཤེས་རབ་དང་། སྙིང་རྗེ། སློབ་གཉེར་གྱི་ཕུལ་དུ་བྱུང་བ་བཅས་ཀྱི་ལམ་འཚོལ་བར་ཞུ།',
    btn: 'ཐོ་འགོད་ལ་ཞུ་བ་འབུལ།',
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): HomeCtaOverride {
  const result: HomeCtaOverride = {};
  (['title1', 'title2', 'body', 'btn'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });
  return result;
}

export function getHomeCtaOverrides(): HomeCtaOverrides {
  const stored = readSiteContent().homeCta;
  if (!isRecord(stored)) return {};

  const overrides: HomeCtaOverrides = {};
  HOME_CTA_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getHomeCtaText(lang: ContentLang): HomeCtaText {
  const defaults = homeCtaDefaults[lang];
  const override = getHomeCtaOverrides()[lang];
  if (!override) return defaults;

  return {
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    body: override.body ?? defaults.body,
    btn: override.btn ?? defaults.btn,
  };
}

export function hasHomeCtaOverride(lang: ContentLang): boolean {
  return Object.keys(getHomeCtaOverrides()[lang] ?? {}).length > 0;
}

export function saveHomeCtaText(lang: ContentLang, text: HomeCtaText): boolean {
  const overrides = getHomeCtaOverrides();
  overrides[lang] = {
    title1: text.title1,
    title2: text.title2,
    body: text.body,
    btn: text.btn,
  };
  return writeSiteContent({ ...readSiteContent(), homeCta: overrides });
}

export function resetHomeCtaText(lang: ContentLang): boolean {
  const overrides = getHomeCtaOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.homeCta;
  else siteContent.homeCta = overrides;
  return writeSiteContent(siteContent);
}