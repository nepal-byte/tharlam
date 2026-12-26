import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export type { ContentLang };

export const ABOUT_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface AboutHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  imageLabel: string;
}

export interface AboutHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  body?: string;
  imageLabel?: string;
}

export type AboutHeroOverrides = Partial<Record<ContentLang, AboutHeroOverride>>;

export const aboutHeroDefaults: Record<ContentLang, AboutHeroText> = {
  en: {
    eyebrow: 'About Us',
    title1: 'Our Story &',
    title2: 'Mission',
    body: 'Tharlam Manjushree Community School is a unique educational center nestled within the peaceful grounds of historic Tharlam Monastery in Boudha-6, Kathmandu.',
    imageLabel: 'School Campus',
  },
  ne: {
    eyebrow: 'हाम्रोबारे',
    title1: 'हाम्रो कथा र',
    title2: 'लक्ष्य',
    body: 'थार्लम मञ्जुश्री सामुदायिक विद्यालय काठमाडौंको बौद्ध-६ मा रहेको ऐतिहासिक थार्लम गुम्बाको शान्त परिसरभित्र अवस्थित एउटा अद्वितीय शैक्षिक केन्द्र हो।',
    imageLabel: 'विद्यालय परिसर',
  },
  bo: {
    eyebrow: 'ང་ཚོའི་སྐོར།',
    title1: 'ང་ཚོའི་ལོ་རྒྱུས་དང་',
    title2: 'དམིགས་ཡུལ།',
    body: 'ཐར་ལམ་མཉཛུཤྲཱི་སྤྱི་ཚོགས་སློབ་གྲྭ་ནི་ཁ་ཐི་མ་ན་དུ་བོད་ནཐ་སྟེང་༦པར་གནས་པའི་ལོ་རྒྱུས་ལྡན་པའི་ཐར་ལམ་དགོན་པའི་ཞི་བདེའི་ཁོར་ཡུག་ནང་དུ་གནས་པའི་ཁྱད་ཆོས་ལྡན་པའི་ཤེས་ཡོན་ལྟེ་གནས་ཤིག་ཡིན།',
    imageLabel: 'སློབ་གྲྭའི་ཁོར་ཡུག',
  },
};







// ─────────────────────────────────────────────────────────────────────────────
// About Hero Image (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
