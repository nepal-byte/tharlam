// tharlam-school/shared/homeFoundation.ts
import type { ContentLang } from './homeIntro';

export type { ContentLang } from './homeIntro';

export const HOME_FOUNDATION_LANGUAGES: { id: ContentLang; label: string; native: string }[] = [
  { id: 'en', label: 'English', native: 'English' },
  { id: 'ne', label: 'Nepali', native: 'नेपाली' },
  { id: 'bo', label: 'Tibetan', native: 'བོད་སྐད།' },
];

export interface FoundationItem {
  number: string;
  titleKey: string;
  titleFallback: string;
  bodyKey: string;
  bodyFallback: string;
}

export interface CoreValue {
  titleKey: string;
  titleFallback: string;
  bodyKey: string;
  bodyFallback: string;
}

/** One language version of the section. All text fields are plain strings. */
export interface FoundationText {
  eyebrow: string;
  title1: string;
  title2: string;
  /** Heading of the third row, rendered as "Our Core Values" by default. */
  valuesTitle: string;
  imageLabel: string;
  imageUrl?: string;
  foundationItems: FoundationItem[];
  coreValues: CoreValue[];
}

/** Saved overrides are stored per language, just like the home intro. */
export type HomeFoundationContent = Record<ContentLang, FoundationText>;

export const homeFoundationDefaults: HomeFoundationContent = {
  en: {
    eyebrow: 'Our Foundation',
    title1: 'Mission, Vision',
    title2: '& Values.',
    valuesTitle: 'Our Core Values',
    imageLabel: 'School Building',
    imageUrl: undefined,
    foundationItems: [
      {
        number: '01',
        titleKey: 'home.foundation.mission.title',
        titleFallback: 'Our Mission',
        bodyKey: 'home.foundation.mission.body',
        bodyFallback:
          'To provide exceptional facilities and an empowering learning environment where students grow into capable, confident, and compassionate individuals prepared to make a meaningful difference in the world.',
      },
      {
        number: '02',
        titleKey: 'home.foundation.vision.title',
        titleFallback: 'Our Vision',
        bodyKey: 'home.foundation.vision.body',
        bodyFallback:
          'To offer holistic, high-quality education grounded in the spiritual wisdom of the Sakya tradition, instilling the core principles of Good Deeds and Good Karma to guide our students toward lives of purpose and integrity.',
      },
    ],
    coreValues: [
      {
        titleKey: 'home.foundation.values.heritage.title',
        titleFallback: 'Heritage & Tradition',
        bodyKey: 'home.foundation.values.heritage.body',
        bodyFallback:
          'Faithfully preserving and honoring the Sakya lineage passed down through generations.',
      },
      {
        titleKey: 'home.foundation.values.commitment.title',
        titleFallback: 'Sacred Commitment',
        bodyKey: 'home.foundation.values.commitment.body',
        bodyFallback:
          'Ensuring our traditional practices, sacred rituals, and rich culture continue to thrive.',
      },
      {
        titleKey: 'home.foundation.values.integrity.title',
        titleFallback: 'Integrity & Purpose',
        bodyKey: 'home.foundation.values.integrity.body',
        bodyFallback:
          'Fostering personal growth built on right action, ethical living, and community service.',
      },
    ],
  },
  ne: {
    eyebrow: 'हाम्रो आधार',
    title1: 'लक्ष्य, दृष्टिकोण',
    title2: 'र मूल्यहरू।',
    valuesTitle: 'हाम्रा मूल मूल्यहरू',
    imageLabel: 'विद्यालय भवन',
    imageUrl: undefined,
    foundationItems: [
      {
        number: '01',
        titleKey: 'home.foundation.mission.title',
        titleFallback: 'हाम्रो लक्ष्य',
        bodyKey: 'home.foundation.mission.body',
        bodyFallback:
          'विद्यार्थीहरूलाई सक्षम, आत्मविश्वासी र करुणामय व्यक्तिका रूपमा विकसित गर्न उत्कृष्ट सुविधा र सशक्त सिकाइ वातावरण प्रदान गर्ने, जसले संसारमा अर्थपूर्ण परिवर्तन ल्याउन तयार होस्।',
      },
      {
        number: '02',
        titleKey: 'home.foundation.vision.title',
        titleFallback: 'हाम्रो दृष्टिकोण',
        bodyKey: 'home.foundation.vision.body',
        bodyFallback:
          'साक्य परम्पराको आध्यात्मिक ज्ञानमा आधारित समग्र, उच्च गुणस्तरीय शिक्षा प्रदान गर्ने, असल कर्म र असल भाग्यका मूल सिद्धान्तहरू स्थापित गर्दै विद्यार्थीहरूलाई उद्देश्य र इमानदारीपूर्ण जीवनतर्फ मार्गदर्शन गर्ने।',
      },
    ],
    coreValues: [
      {
        titleKey: 'home.foundation.values.heritage.title',
        titleFallback: 'सम्पदा र परम्परा',
        bodyKey: 'home.foundation.values.heritage.body',
        bodyFallback:
          'पुस्तौंदेखि हस्तान्तरण हुँदै आएको साक्य वंशावलीलाई निष्ठापूर्वक संरक्षण र सम्मान गर्दै।',
      },
      {
        titleKey: 'home.foundation.values.commitment.title',
        titleFallback: 'पवित्र प्रतिबद्धता',
        bodyKey: 'home.foundation.values.commitment.body',
        bodyFallback:
          'हाम्रा परम्परागत अभ्यासहरू, पवित्र अनुष्ठानहरू र समृद्ध संस्कृति फस्टाउँदै रहन सुनिश्चित गर्दै।',
      },
      {
        titleKey: 'home.foundation.values.integrity.title',
        titleFallback: 'इमानदारी र उद्देश्य',
        bodyKey: 'home.foundation.values.integrity.body',
        bodyFallback:
          'सही कर्म, नैतिक जीवन र सामुदायिक सेवामा आधारित व्यक्तिगत विकासलाई प्रोत्साहन गर्दै।',
      },
    ],
  },
  bo: {
    eyebrow: 'ང་ཚོའི་རྨང་གཞི།',
    title1: 'དམིགས་བསལ། མཐོང་ཆེན།',
    title2: 'དང་རིན་ཐང་།',
    valuesTitle: 'ང་ཚོའི་རྩ་བའི་རིན་ཐང་།',
    imageLabel: 'སློབ་གྲྭའི་ཁང་བ།',
    imageUrl: undefined,
    foundationItems: [
      {
        number: '01',
        titleKey: 'home.foundation.mission.title',
        titleFallback: 'ང་ཚོའི་དམིགས་བསལ།',
        bodyKey: 'home.foundation.mission.body',
        bodyFallback:
          'སློབ་མ་ཚོ་ནུས་པ་དང་ལྡན་པ། ཡིད་ཆེས་ལྡན་པ། སྙིང་རྗེ་ལྡན་པའི་མི་སྣ་རུ་འཚར་ལོངས་བྱེད་པའི་སློབ་སྦྱོང་གི་ཁོར་ཡུག་ཕུན་སུམ་ཚོགས་པ་དང་བཅས་པ་མཁོ་སྤྲོད་བྱེད་པ་དང་། འཛམ་གླིང་ལ་དོན་དང་ལྡན་པའི་འགྱུར་བ་བཟོ་ཐུབ་པའི་ཆེད་དུ་ཁོང་ཚོར་སྦྱོང་བརྡར་སྤྲོད་པ།',
      },
      {
        number: '02',
        titleKey: 'home.foundation.vision.title',
        titleFallback: 'ང་ཚོའི་མཐོང་ཆེན།',
        bodyKey: 'home.foundation.vision.body',
        bodyFallback:
          'ས་སྐྱའི་ལུགས་ཀྱི་ཐུགས་རྗེ་དང་ཤེས་རབ་ཀྱི་རྨང་གཞིའི་སྟེང་། བྱས་རྗེས་བཟང་པོ་དང་ལས་རྒྱུ་བཟང་པོའི་རྩ་བའི་ལྟ་བ་བརྟན་པོར་བཙུགས་ཏེ། སློབ་མ་ཚོ་དོན་དང་ལྡན་པ། དྲང་བདེན་ལྡན་པའི་འཚོ་བར་ཁྲིད་པའི་ཆེད་དུ་ཆ་ཚང་བ། ཚད་མཐོའི་ཤེས་ཡོན་མཁོ་སྤྲོད་བྱེད་པ།',
      },
    ],
    coreValues: [
      {
        titleKey: 'home.foundation.values.heritage.title',
        titleFallback: 'གོང་འཕེལ་དང་སྲོལ་རྒྱུན།',
        bodyKey: 'home.foundation.values.heritage.body',
        bodyFallback:
          'མི་རབས་ནས་མི་རབས་བར་བརྒྱུད་དེ་ཡོང་བའི་ས་སྐྱའི་བརྒྱུད་པ་དེ་དད་དམ་དང་བཅས་ཉར་ཚགས་དང་གུས་བཀུར་བྱེད་པ།',
      },
      {
        titleKey: 'home.foundation.values.commitment.title',
        titleFallback: 'དམ་ཚིག་གི་ཁས་ལེན།',
        bodyKey: 'home.foundation.values.commitment.body',
        bodyFallback:
          'ང་ཚོའི་སྲོལ་རྒྱུན་གྱི་ལག་ལེན། དམ་པའི་ཆོ་ག རིག་གནས་ཕུན་སུམ་ཚོགས་པ་དེ་དག་མུ་མཐུད་དར་རྒྱས་འགྲོ་བར་བྱེད་པ།',
      },
      {
        titleKey: 'home.foundation.values.integrity.title',
        titleFallback: 'དྲང་བདེན་དང་དམིགས་བསལ།',
        bodyKey: 'home.foundation.values.integrity.body',
        bodyFallback:
          'བྱ་བ་ཡང་དག་པ། ཚུལ་ཁྲིམས་ལྡན་པའི་འཚོ་བ། སྤྱི་ཚོགས་ལ་ཞབས་ཞུ་བཅས་ཀྱི་སྟེང་ནས་མི་སྒེར་གྱི་འཕེལ་རྒྱས་གསོ་སྐྱོང་བྱེད་པ།',
      },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Storage helpers — the same `site_content` record used by the home intro
// ─────────────────────────────────────────────────────────────────────────────


export type HomeFoundationOverrides = Partial<Record<ContentLang, Partial<FoundationText>>>;

/** Only the fields an admin actually edited (no defaults mixed in). */




// ─────────────────────────────────────────────────────────────────────────────
// Section photo — shared by all languages, just like the home intro image
// ─────────────────────────────────────────────────────────────────────────────





/** Reset one language, or every language when no language is given. */
