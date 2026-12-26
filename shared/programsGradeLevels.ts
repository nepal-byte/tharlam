import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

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
