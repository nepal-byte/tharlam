import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export type { ContentLang };

export const ADMISSION_HERO_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface AdmissionHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  imageLabel: string;
}

export interface AdmissionHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  body?: string;
  imageLabel?: string;
}

export type AdmissionHeroOverrides = Partial<Record<ContentLang, AdmissionHeroOverride>>;

export const admissionHeroDefaults: Record<ContentLang, AdmissionHeroText> = {
  en: {
    eyebrow: 'Admission',
    title1: 'Join our',
    title2: 'community.',
    body: 'Begin your journey with Tharlam Manjushree Community School. We welcome students from all backgrounds who seek holistic education rooted in wisdom and compassion.',
    imageLabel: 'School Campus',
  },
  ne: {
    eyebrow: 'भर्ना',
    title1: 'हाम्रो समुदायमा',
    title2: 'सामेल हुनुहोस्।',
    body: 'थार्लम मञ्जुश्री सामुदायिक विद्यालयसँग आफ्नो यात्रा सुरु गर्नुहोस्। ज्ञान र करुणामा आधारित समग्र शिक्षा खोज्ने सबै पृष्ठभूमिका विद्यार्थीहरूलाई हामी स्वागत गर्दछौं।',
    imageLabel: 'विद्यालय परिसर',
  },
  bo: {
    eyebrow: 'ཐོ་འགོད།',
    title1: 'ང་ཚོའི་སྤྱི་ཚོགས་ལ་',
    title2: 'མཉམ་ཞུགས་གནང་།',
    body: 'ཐར་ལམ་མཉཛུཤྲཱི་སྤྱི་ཚོགས་སློབ་གྲྭ་དང་མཉམ་དུ་ཁྱེད་ཀྱི་འགྲུལ་བཞུད་འགོ་འཛུགས་གནང་། ཤེས་རབ་དང་སྙིང་རྗེ་ལ་རྨང་གཞི་བཅོལ་བའི་ཕྱོགས་ཡོངས་ནས་བསྡུས་པའི་ཤེས་ཡོན་འཚོལ་བའི་རྒྱབ་ལྗོངས་སྣ་ཚོགས་ཀྱི་སློབ་མ་ཚོ་ལ་ང་ཚོས་དགའ་བསུ་ཞུ་བཞིན་ཡོད།',
    imageLabel: 'སློབ་གྲྭའི་ཁོར་ཡུག',
  },
};







// ─────────────────────────────────────────────────────────────────────────────
// Admission Hero Image (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
