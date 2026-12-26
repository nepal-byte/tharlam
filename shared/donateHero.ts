import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export type { ContentLang };

export const DONATE_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface DonateHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  imageLabel: string;
}

export interface DonateHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  body?: string;
  imageLabel?: string;
}

export type DonateHeroOverrides = Partial<Record<ContentLang, DonateHeroOverride>>;

export const donateHeroDefaults: Record<ContentLang, DonateHeroText> = {
  en: {
    eyebrow: 'Donate & Support',
    title1: 'Support the future',
    title2: 'of our students.',
    body: 'Your generous contribution helps us provide quality education, maintain our facilities, and support students from all backgrounds in their educational journey.',
    imageLabel: 'Students Learning',
  },
  ne: {
    eyebrow: 'दान गर्नुहोस् र समर्थन गर्नुहोस्',
    title1: 'हाम्रा विद्यार्थीहरूको',
    title2: 'भविष्यलाई समर्थन गर्नुहोस्।',
    body: 'तपाईंको उदार योगदानले हामीलाई गुणस्तरीय शिक्षा प्रदान गर्न, हाम्रा सुविधाहरू कायम राख्न, र सबै पृष्ठभूमिका विद्यार्थीहरूलाई उनीहरूको शैक्षिक यात्रामा समर्थन गर्न मद्दत गर्दछ।',
    imageLabel: 'विद्यार्थीहरू सिक्दै',
  },
  bo: {
    eyebrow: 'སྦྱིན་པ་དང་རྒྱབ་སྐྱོར།',
    title1: 'ང་ཚོའི་སློབ་མ་ཚོའི་',
    title2: 'མ་འོངས་པར་རྒྱབ་སྐྱོར་གནང་།',
    body: 'ཁྱེད་ཀྱི་སྦྱིན་པ་ཆེན་པོས་ང་ཚོར་སྤུན་ཟླའི་ཤེས་ཡོན་མཁོ་སྤྲོད་བྱེད་པ་དང་། ང་ཚོའི་སྒྲིག་གཞི་ཚོ་སྲུང་སྐྱོབ་བྱེད་པ། རྒྱབ་ལྗོངས་སྣ་ཚོགས་ཀྱི་སློབ་མ་ཚོའི་ཤེས་ཡོན་གྱི་འགྲུལ་བཞུད་ལ་རྒྱབ་སྐྱོར་བྱེད་པར་རོགས་རམ་བྱེད།',
    imageLabel: 'སློབ་མ་ཚོ་སློབ་སྦྱོང་བྱེད་བཞིན་པ།',
  },
};







// ─────────────────────────────────────────────────────────────────────────────
// Donate Hero Image (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
