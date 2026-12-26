import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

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







// ─────────────────────────────────────────────────────────────────────────────
// Programs Hero Image (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
