import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const STUDENTS_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface StudentsHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  p1: string;
  p2: string;
  imageLabel: string;
}

export interface StudentsHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  p1?: string;
  p2?: string;
  imageLabel?: string;
}

export type StudentsHeroOverrides = Partial<Record<ContentLang, StudentsHeroOverride>>;

export const studentsHeroDefaults: Record<ContentLang, StudentsHeroText> = {
  en: {
    eyebrow: 'Our Students',
    title1: 'Our Students Come from',
    title2: 'Different Districts Across Nepal',
    p1: "Tharlam Manjushree School is home to young monks from different parts of Nepal. According to our current records, our students come from 21 districts, with Sindhupalchok District contributing the largest number, with 18 students from different villages. Other students come from districts including Okhaldhunga, Dolpa, Kavrepalanchok, Makwanpur, and many others.",
    p2: "Each student brings a unique background, culture, and tradition from their home community. Together, they form a diverse monastic community united by education, Buddhist teachings, compassion, and wisdom.",
    imageLabel: 'Our Students',
  },
  ne: {
    eyebrow: 'हाम्रा विद्यार्थीहरू',
    title1: 'हाम्रा विद्यार्थीहरू',
    title2: 'नेपालका विभिन्न जिल्लाहरूबाट आउँछन्',
    p1: 'थार्लम मञ्जुश्री विद्यालय नेपालका विभिन्न भागका युवा भिक्षुहरूको घर हो। हाम्रो हालको अभिलेख अनुसार, हाम्रा विद्यार्थीहरू २१ जिल्लाबाट आउँछन्, जसमा सिन्धुपाल्चोक जिल्लाको सबैभन्दा ठूलो संख्या छ, विभिन्न गाउँका १८ विद्यार्थीहरू। अन्य विद्यार्थीहरू ओखलढुंगा, डोल्पा, काभ्रेपलाञ्चोक, मकवानपुर र अन्य धेरै जिल्लाहरूबाट आउँछन्।',
    p2: 'प्रत्येक विद्यार्थीले आफ्नो गृह समुदायबाट एक अद्वितीय पृष्ठभूमि, संस्कृति र परम्परा ल्याउँछ। सँगै, उनीहरूले शिक्षा, बौद्ध शिक्षा, करुणा र ज्ञानद्वारा एकजुट विविध गुम्बा समुदाय गठन गर्छन्।',
    imageLabel: 'हाम्रा विद्यार्थीहरू',
  },
  bo: {
    eyebrow: 'ང་ཚོའི་སློབ་མ།',
    title1: 'ང་ཚོའི་སློབ་མ་ཚོ་ནི་',
    title2: 'བལ་ཡུལ་གྱི་རྫོང་ཁག་སྣ་ཚོགས་ནས་ཡོང་བ་ཡིན།',
    p1: 'ཐར་ལམ་མཉཛུཤྲཱི་སློབ་གྲྭ་ནི་བལ་ཡུལ་གྱི་ས་ཁུལ་སྣ་ཚོགས་ནས་ཡོང་བའི་གཞོན་ནུའི་དགོན་པའི་སློབ་མ་ཚོའི་གནས་ཡིན། ང་ཚོའི་ད་ལྟའི་ཐོ་ཁོངས་ལྟར་ན། ང་ཚོའི་སློབ་མ་ཚོ་ནི་རྫོང་ཁག་༢༡ནས་ཡོང་བ་ཡིན་པ་དང་། སིན་དུ་པལ་ཆོག་རྫོང་ཁག་ནས་གྲངས་ཀ་མང་ཤོས་ཡོང་བ་སྟེ་གྲོང་ཚོ་སྣ་ཚོགས་ནས་སློབ་མ་༡༨ཡོད། སློབ་མ་གཞན་ཚོ་ནི་ཨོ་ཁལ་དུང་ག་དང་། ཌོལ་པ། ཀ་བྲེ་པ་ལ་ཆོག མ་ཀ་ཝན་པུར་སོགས་རྫོང་ཁག་སྣ་ཚོགས་ནས་ཡོང་བ་ཡིན།',
    p2: 'སློབ་མ་རེ་རེས་རང་གི་གྲོང་ཚོའི་རྒྱབ་ལྗོངས་དང་། རིག་གནས། སྲོལ་རྒྱུན་བཅས་ཁྱད་པར་བ་ཞིག་ཁྱེར་ཡོང་གི་ཡོད། མཉམ་དུ་ཁོང་ཚོས་ཤེས་ཡོན་དང་། སངས་རྒྱས་ཀྱི་བསྟན་པ། སྙིང་རྗེ། ཤེས་རབ་བཅས་ཀྱིས་མཐུན་སྒྲིལ་བའི་དགོན་པའི་སྤྱི་ཚོགས་སྣ་ཚོགས་ཤིག་གྲུབ་ཡོད།',
    imageLabel: 'ང་ཚོའི་སློབ་མ།',
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): StudentsHeroOverride {
  const result: StudentsHeroOverride = {};
  (['eyebrow', 'title1', 'title2', 'p1', 'p2', 'imageLabel'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });
  return result;
}

export function getStudentsHeroOverrides(): StudentsHeroOverrides {
  const stored = readSiteContent().studentsHero;
  if (!isRecord(stored)) return {};

  const overrides: StudentsHeroOverrides = {};
  STUDENTS_HERO_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getStudentsHeroText(lang: ContentLang): StudentsHeroText {
  const defaults = studentsHeroDefaults[lang];
  const override = getStudentsHeroOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    p1: override.p1 ?? defaults.p1,
    p2: override.p2 ?? defaults.p2,
    imageLabel: override.imageLabel ?? defaults.imageLabel,
  };
}

export function hasStudentsHeroOverride(lang: ContentLang): boolean {
  return Object.keys(getStudentsHeroOverrides()[lang] ?? {}).length > 0;
}

export function saveStudentsHeroText(lang: ContentLang, text: StudentsHeroText): boolean {
  const overrides = getStudentsHeroOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    p1: text.p1,
    p2: text.p2,
    imageLabel: text.imageLabel,
  };
  return writeSiteContent({ ...readSiteContent(), studentsHero: overrides });
}

export function resetStudentsHeroText(lang: ContentLang): boolean {
  const overrides = getStudentsHeroOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.studentsHero;
  else siteContent.studentsHero = overrides;
  return writeSiteContent(siteContent);
}

// ─────────────────────────────────────────────────────────────────────────────
// Students Hero Image (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/;

export function getStudentsHeroImage(): string | null {
  const stored = readSiteContent().studentsHeroImage;
  return typeof stored === 'string' && IMAGE_DATA_URL.test(stored) ? stored : null;
}

export function saveStudentsHeroImage(dataUrl: string): boolean {
  if (!IMAGE_DATA_URL.test(dataUrl)) return false;
  return writeSiteContent({ ...readSiteContent(), studentsHeroImage: dataUrl });
}

export function resetStudentsHeroImage(): boolean {
  const siteContent = readSiteContent();
  delete siteContent.studentsHeroImage;
  return writeSiteContent(siteContent);
}