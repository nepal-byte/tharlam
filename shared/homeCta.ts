import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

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
