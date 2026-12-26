import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export type { ContentLang };

export const ABOUT_CTA_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface AboutCtaText {
  title: string;
  description: string;
  button: string;
}

export interface AboutCtaOverride {
  title?: string;
  description?: string;
  button?: string;
}

export type AboutCtaOverrides = Partial<Record<ContentLang, AboutCtaOverride>>;

export const aboutCtaDefaults: Record<ContentLang, AboutCtaText> = {
  en: {
    title: 'Want to learn more?',
    description: "Visit our campus, meet our teachers, and discover how Tharlam Manjushree School can shape your child's future.",
    button: 'Contact Us',
  },
  ne: {
    title: 'अझ धेरै जान्न चाहनुहुन्छ?',
    description: 'हाम्रो क्याम्पसको भ्रमण गर्नुहोस्, हाम्रा शिक्षकहरूलाई भेट्नुहोस्, र थार्लम मञ्जुश्री विद्यालयले तपाईंको बच्चाको भविष्यलाई कसरी आकार दिन सक्छ भनेर पत्ता लगाउनुहोस्।',
    button: 'सम्पर्क गर्नुहोस्',
  },
  bo: {
    title: 'དེ་ལས་མང་བ་ཤེས་འདོད་ཡོད་པས།',
    description: 'ང་ཚོའི་སློབ་གྲྭར་བཀྲིན་ཕེབས་ཏེ་དགེ་རྒན་ཚོ་དང་འཕྲད་པ་དང་། ཐར་ལམ་མཉཛུཤྲཱི་སློབ་གྲྭས་ཁྱེད་ཀྱི་བྱིས་པའི་མ་འོངས་པར་ཇི་ལྟར་ཕན་པ་བཟོ་ཐུབ་པ་ཤེས་པར་བྱ།',
    button: 'ང་ཚོ་དང་འབྲེལ་བ་བྱོས།',
  },
};
