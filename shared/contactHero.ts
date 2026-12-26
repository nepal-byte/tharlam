import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export type { ContentLang };

export const CONTACT_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface ContactHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
}

export interface ContactHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  body?: string;
}

export type ContactHeroOverrides = Partial<Record<ContentLang, ContactHeroOverride>>;

export const contactHeroDefaults: Record<ContentLang, ContactHeroText> = {
  en: {
    eyebrow: 'Contact Us',
    title1: 'Get in touch',
    title2: 'with us.',
    body: "Have questions about admissions, programs, or visiting our campus? We're here to help and would love to hear from you.",
  },
  ne: {
    eyebrow: 'सम्पर्क गर्नुहोस्',
    title1: 'हामीसँग',
    title2: 'सम्पर्क गर्नुहोस्।',
    body: 'भर्ना, कार्यक्रम वा हाम्रो क्याम्पसको भ्रमणको बारेमा प्रश्नहरू छन्? हामी यहाँ मद्दत गर्न र तपाईंबाट सुन्न चाहन्छौं।',
  },
  bo: {
    eyebrow: 'འབྲེལ་བ་གནང་།',
    title1: 'ང་ཚོ་དང་མཉམ་དུ་',
    title2: 'འབྲེལ་བ་གནང་།',
    body: 'ཐོ་འགོད་དང་། ལས་རིམ། ང་ཚོའི་སློབ་གྲྭར་བསྐྱོད་ཞུ་བཅས་ཀྱི་སྐོར་ལ་དྲི་བ་ཡོད་པས། ང་ཚོ་ནི་རོགས་རམ་བྱེད་པ་དང་ཁྱེད་ཀྱི་གནས་ཚུལ་ཐོབ་འདོད་ཡོད།',
  },
};
