import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const ADMISSION_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface AdmissionHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  imageLabel: string;
}

export interface AdmissionHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  body?: string;
  imageLabel?: string;
}

export type AdmissionHeroOverrides = Partial<Record<ContentLang, AdmissionHeroOverride>>;

export const admissionHeroDefaults: Record<ContentLang, AdmissionHeroText> = {
  en: {
    eyebrow: 'Admission',
    title1: 'Join our',
    title2: 'community.',
    body: 'Begin your journey with Tharlam Manjushree Community School. We welcome students from all backgrounds who seek holistic education rooted in wisdom and compassion.',
    imageLabel: 'School Campus',
  },
  ne: {
    eyebrow: 'भर्ना',
    title1: 'हाम्रो समुदायमा',
    title2: 'सामेल हुनुहोस्।',
    body: 'थार्लम मञ्जुश्री सामुदायिक विद्यालयसँग आफ्नो यात्रा सुरु गर्नुहोस्। ज्ञान र करुणामा आधारित समग्र शिक्षा खोज्ने सबै पृष्ठभूमिका विद्यार्थीहरूलाई हामी स्वागत गर्दछौं।',
    imageLabel: 'विद्यालय परिसर',
  },
  bo: {
    eyebrow: 'ཐོ་འགོད།',
    title1: 'ང་ཚོའི་སྤྱི་ཚོགས་ལ་',
    title2: 'མཉམ་ཞུགས་གནང་།',
    body: 'ཐར་ལམ་མཉཛུཤྲཱི་སྤྱི་ཚོགས་སློབ་གྲྭ་དང་མཉམ་དུ་ཁྱེད་ཀྱི་འགྲུལ་བཞུད་འགོ་འཛུགས་གནང་། ཤེས་རབ་དང་སྙིང་རྗེ་ལ་རྨང་གཞི་བཅོལ་བའི་ཕྱོགས་ཡོངས་ནས་བསྡུས་པའི་ཤེས་ཡོན་འཚོལ་བའི་རྒྱབ་ལྗོངས་སྣ་ཚོགས་ཀྱི་སློབ་མ་ཚོ་ལ་ང་ཚོས་དགའ་བསུ་ཞུ་བཞིན་ཡོད།',
    imageLabel: 'སློབ་གྲྭའི་ཁོར་ཡུག',
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): AdmissionHeroOverride {
  const result: AdmissionHeroOverride = {};
  (['eyebrow', 'title1', 'title2', 'body', 'imageLabel'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });
  return result;
}

export function getAdmissionHeroOverrides(): AdmissionHeroOverrides {
  const stored = readSiteContent().admissionHero;
  if (!isRecord(stored)) return {};

  const overrides: AdmissionHeroOverrides = {};
  ADMISSION_HERO_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getAdmissionHeroText(lang: ContentLang): AdmissionHeroText {
  const defaults = admissionHeroDefaults[lang];
  const override = getAdmissionHeroOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    body: override.body ?? defaults.body,
    imageLabel: override.imageLabel ?? defaults.imageLabel,
  };
}

export function hasAdmissionHeroOverride(lang: ContentLang): boolean {
  return Object.keys(getAdmissionHeroOverrides()[lang] ?? {}).length > 0;
}

export function saveAdmissionHeroText(lang: ContentLang, text: AdmissionHeroText): boolean {
  const overrides = getAdmissionHeroOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    body: text.body,
    imageLabel: text.imageLabel,
  };
  return writeSiteContent({ ...readSiteContent(), admissionHero: overrides });
}

export function resetAdmissionHeroText(lang: ContentLang): boolean {
  const overrides = getAdmissionHeroOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.admissionHero;
  else siteContent.admissionHero = overrides;
  return writeSiteContent(siteContent);
}

// ─────────────────────────────────────────────────────────────────────────────
// Admission Hero Image (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/;

export function getAdmissionHeroImage(): string | null {
  const stored = readSiteContent().admissionHeroImage;
  return typeof stored === 'string' && IMAGE_DATA_URL.test(stored) ? stored : null;
}

export function saveAdmissionHeroImage(dataUrl: string): boolean {
  if (!IMAGE_DATA_URL.test(dataUrl)) return false;
  return writeSiteContent({ ...readSiteContent(), admissionHeroImage: dataUrl });
}

export function resetAdmissionHeroImage(): boolean {
  const siteContent = readSiteContent();
  delete siteContent.admissionHeroImage;
  return writeSiteContent(siteContent);
}