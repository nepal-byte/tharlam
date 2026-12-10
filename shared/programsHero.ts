import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const PROGRAMS_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface ProgramsHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  imageLabel: string;
}

export interface ProgramsHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  body?: string;
  imageLabel?: string;
}

export type ProgramsHeroOverrides = Partial<Record<ContentLang, ProgramsHeroOverride>>;

export const programsHeroDefaults: Record<ContentLang, ProgramsHeroText> = {
  en: {
    eyebrow: 'Programs',
    title1: 'Our Programs &',
    title2: 'Curriculum',
    body: 'Discover our comprehensive curriculum blending academic excellence with spiritual development.',
    imageLabel: 'Classroom Learning',
  },
  ne: {
    eyebrow: 'कार्यक्रमहरू',
    title1: 'हाम्रा कार्यक्रम र',
    title2: 'पाठ्यक्रम',
    body: 'शैक्षिक उत्कृष्टता र आध्यात्मिक विकासलाई मिश्रण गर्ने हाम्रो व्यापक पाठ्यक्रम पत्ता लगाउनुहोस्।',
    imageLabel: 'कक्षाकोठा सिकाइ',
  },
  bo: {
    eyebrow: 'ལས་རིམ་ཁག',
    title1: 'ང་ཚོའི་ལས་རིམ་དང་',
    title2: 'སློབ་གཞི།',
    body: 'སློབ་གཉེར་གྱི་ཕུལ་དུ་བྱུང་བ་དང་ཐུགས་ཀྱི་འཕེལ་རྒྱས་ཟུང་འབྲེལ་བྱས་པའི་ང་ཚོའི་ཕྱོགས་ཡོངས་ནས་བསྡུས་པའི་སློབ་གཞི་ཤོག་',
    imageLabel: 'སློབ་ཁང་གི་སློབ་སྦྱོང་།',
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): ProgramsHeroOverride {
  const result: ProgramsHeroOverride = {};
  (['eyebrow', 'title1', 'title2', 'body', 'imageLabel'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });
  return result;
}

export function getProgramsHeroOverrides(): ProgramsHeroOverrides {
  const stored = readSiteContent().programsHero;
  if (!isRecord(stored)) return {};

  const overrides: ProgramsHeroOverrides = {};
  PROGRAMS_HERO_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getProgramsHeroText(lang: ContentLang): ProgramsHeroText {
  const defaults = programsHeroDefaults[lang];
  const override = getProgramsHeroOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    body: override.body ?? defaults.body,
    imageLabel: override.imageLabel ?? defaults.imageLabel,
  };
}

export function hasProgramsHeroOverride(lang: ContentLang): boolean {
  return Object.keys(getProgramsHeroOverrides()[lang] ?? {}).length > 0;
}

export function saveProgramsHeroText(lang: ContentLang, text: ProgramsHeroText): boolean {
  const overrides = getProgramsHeroOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    body: text.body,
    imageLabel: text.imageLabel,
  };
  return writeSiteContent({ ...readSiteContent(), programsHero: overrides });
}

export function resetProgramsHeroText(lang: ContentLang): boolean {
  const overrides = getProgramsHeroOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.programsHero;
  else siteContent.programsHero = overrides;
  return writeSiteContent(siteContent);
}

// ─────────────────────────────────────────────────────────────────────────────
// Programs Hero Image (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/;

export function getProgramsHeroImage(): string | null {
  const stored = readSiteContent().programsHeroImage;
  return typeof stored === 'string' && IMAGE_DATA_URL.test(stored) ? stored : null;
}

export function saveProgramsHeroImage(dataUrl: string): boolean {
  if (!IMAGE_DATA_URL.test(dataUrl)) return false;
  return writeSiteContent({ ...readSiteContent(), programsHeroImage: dataUrl });
}

export function resetProgramsHeroImage(): boolean {
  const siteContent = readSiteContent();
  delete siteContent.programsHeroImage;
  return writeSiteContent(siteContent);
}