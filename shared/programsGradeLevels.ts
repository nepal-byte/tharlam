import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const PROGRAMS_GRADE_LEVELS_LANGUAGES = HOME_INTRO_LANGUAGES;
export const LEVEL_COUNT = 3;
export const BULLET_COUNTS = [3, 2, 3];

export interface GradeLevel {
  title: string;
  range: string;
  bullets: string[];
}

export interface ProgramsGradeLevelsText {
  eyebrow: string;
  title1: string;
  title2: string;
  levels: GradeLevel[];
}

export interface GradeLevelOverride {
  title?: string;
  range?: string;
  bullets?: (string | undefined)[];
}

export interface ProgramsGradeLevelsOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  levels?: GradeLevelOverride[];
}

export type ProgramsGradeLevelsOverrides = Partial<Record<ContentLang, ProgramsGradeLevelsOverride>>;

export const programsGradeLevelsDefaults: Record<ContentLang, ProgramsGradeLevelsText> = {
  en: {
    eyebrow: 'Grade Levels',
    title1: 'Education for',
    title2: 'Every Stage.',
    levels: [
      {
        title: 'Pre-Primary',
        range: 'Nursery to Kindergarten',
        bullets: [
          'Play-based learning environment',
          'Early literacy and numeracy skills',
          'Social and emotional development',
        ],
      },
      {
        title: 'Primary',
        range: 'Grades 1 to 5',
        bullets: [
          'Strong foundation in core subjects',
          'Introduction to Tibetan language and culture',
        ],
      },
      {
        title: 'Secondary',
        range: 'Grades 6 to 10',
        bullets: [
          'Advanced academic curriculum',
          'Preparation for national examinations',
          'Leadership and extracurricular opportunities',
        ],
      },
    ],
  },
  ne: {
    eyebrow: 'कक्षा स्तरहरू',
    title1: 'प्रत्येक चरणको लागि',
    title2: 'शिक्षा।',
    levels: [
      {
        title: 'प्रारम्भिक',
        range: 'नर्सरीदेखि किन्डरगार्टनसम्म',
        bullets: [
          'खेलमा आधारित सिकाइ वातावरण',
          'प्रारम्भिक साक्षरता र संख्यात्मक सीपहरू',
          'सामाजिक र भावनात्मक विकास',
        ],
      },
      {
        title: 'प्राथमिक',
        range: 'कक्षा १ देखि ५ सम्म',
        bullets: [
          'मुख्य विषयहरूमा बलियो जग',
          'तिब्बती भाषा र संस्कृतिको परिचय',
        ],
      },
      {
        title: 'माध्यमिक',
        range: 'कक्षा ६ देखि १० सम्म',
        bullets: [
          'उन्नत शैक्षिक पाठ्यक्रम',
          'राष्ट्रिय परीक्षाहरूको तयारी',
          'नेतृत्व र पाठ्यक्रम बाहिरका अवसरहरू',
        ],
      },
    ],
  },
  bo: {
    eyebrow: 'སློབ་རིམ་ཁག',
    title1: 'ཕྱོགས་ཡོངས་ནས་',
    title2: 'ཤེས་ཡོན།',
    levels: [
      {
        title: 'སྔོན་འགོད།',
        range: 'ནར་སེ་རི་ནས་བྱིས་སྐྱོང་ཚན་ཁག་བར།',
        bullets: [
          'རྩེད་མོར་བརྟེན་པའི་སློབ་སྦྱོང་གི་ཁོར་ཡུག',
          'སྔོན་འགོད་ཀྱི་ཡིག་ཀློག་དང་ཨང་རྩིས་ཀྱི་ནུས་པ།',
          'སྤྱི་ཚོགས་དང་སེམས་ཁམས་ཀྱི་འཕེལ་རྒྱས།',
        ],
      },
      {
        title: 'འབྲིང་རིམ་དང་པོ།',
        range: 'སློབ་རིམ་༡ནས་༥བར།',
        bullets: [
          'གཙོ་བོའི་ཆོས་ཚན་ཁག་ལ་རྨང་གཞི་བརྟན་པོ།',
          'བོད་ཡིག་དང་རིག་གནས་ལ་ངོ་སྤྲོད།',
        ],
      },
      {
        title: 'འབྲིང་རིམ་གཉིས་པ།',
        range: 'སློབ་རིམ་༦ནས་༡༠བར།',
        bullets: [
          'མཐོ་རིམ་གྱི་སློབ་གཞི།',
          'རྒྱལ་ཁབ་ཀྱི་རྒྱུགས་སྤྲོད་ལ་གྲ་སྒྲིག',
          'འགོ་ཁྲིད་དང་སློབ་གཞི་ཕྱིའི་གོ་སྐབས།',
        ],
      },
    ],
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): ProgramsGradeLevelsOverride {
  const result: ProgramsGradeLevelsOverride = {};

  (['eyebrow', 'title1', 'title2'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });

  if (Array.isArray(value.levels)) {
    result.levels = value.levels.map((entry) => {
      const item = isRecord(entry) ? entry : {};
      const level: GradeLevelOverride = {};
      (['title', 'range'] as const).forEach((field) => {
        const text = asString(item[field]);
        if (text !== undefined) level[field] = text;
      });
      if (Array.isArray(item.bullets)) level.bullets = item.bullets.map(asString);
      return level;
    });
  }

  return result;
}

export function getProgramsGradeLevelsOverrides(): ProgramsGradeLevelsOverrides {
  const stored = readSiteContent().programsGradeLevels;
  if (!isRecord(stored)) return {};

  const overrides: ProgramsGradeLevelsOverrides = {};
  PROGRAMS_GRADE_LEVELS_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getProgramsGradeLevelsText(lang: ContentLang): ProgramsGradeLevelsText {
  const defaults = programsGradeLevelsDefaults[lang];
  const override = getProgramsGradeLevelsOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    levels: Array.from({ length: LEVEL_COUNT }, (_, index) => {
      const saved = override.levels?.[index];
      const fallback = defaults.levels[index];
      const bulletCount = BULLET_COUNTS[index];
      return {
        title: saved?.title ?? fallback.title,
        range: saved?.range ?? fallback.range,
        bullets: Array.from({ length: bulletCount }, (_, i) => {
          return saved?.bullets?.[i] ?? fallback.bullets[i];
        }),
      };
    }),
  };
}

export function hasProgramsGradeLevelsOverride(lang: ContentLang): boolean {
  return Object.keys(getProgramsGradeLevelsOverrides()[lang] ?? {}).length > 0;
}

export function saveProgramsGradeLevelsText(lang: ContentLang, text: ProgramsGradeLevelsText): boolean {
  const overrides = getProgramsGradeLevelsOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    levels: text.levels.map((level) => ({
      title: level.title,
      range: level.range,
      bullets: [...level.bullets],
    })),
  };
  return writeSiteContent({ ...readSiteContent(), programsGradeLevels: overrides });
}

export function resetProgramsGradeLevelsText(lang: ContentLang): boolean {
  const overrides = getProgramsGradeLevelsOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.programsGradeLevels;
  else siteContent.programsGradeLevels = overrides;
  return writeSiteContent(siteContent);
}