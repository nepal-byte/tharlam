import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const DONATE_WHY_LANGUAGES = HOME_INTRO_LANGUAGES;
export const WHY_CARD_COUNT = 4;

export interface WhyCard {
  title: string;
  body: string;
}

export interface DonateWhyText {
  eyebrow: string;
  title1: string;
  title2: string;
  cards: WhyCard[];
}

export interface WhyCardOverride {
  title?: string;
  body?: string;
}

export interface DonateWhyOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  cards?: WhyCardOverride[];
}

export type DonateWhyOverrides = Partial<Record<ContentLang, DonateWhyOverride>>;

export const donateWhyDefaults: Record<ContentLang, DonateWhyText> = {
  en: {
    eyebrow: 'Why Donate',
    title1: 'Your generosity',
    title2: 'transforms lives.',
    cards: [
      {
        title: 'Quality Education',
        body: 'Your donation helps us hire dedicated teachers and provide modern learning materials.',
      },
      {
        title: 'Safe Infrastructure',
        body: 'Contributions allow us to maintain and upgrade our classrooms, library, and meditation halls.',
      },
      {
        title: 'Nutritious Meals',
        body: 'We provide healthy daily meals to ensure our students have the energy to focus and learn.',
      },
      {
        title: 'Scholarships',
        body: 'Your support opens doors for children from low-income families to receive an excellent education.',
      },
    ],
  },
  ne: {
    eyebrow: 'किन दान गर्ने',
    title1: 'तपाईंको उदारता',
    title2: 'जीवन परिवर्तन गर्दछ।',
    cards: [
      {
        title: 'गुणस्तरीय शिक्षा',
        body: 'तपाईंको दानले हामीलाई समर्पित शिक्षकहरू भर्ना गर्न र आधुनिक सिकाइ सामग्रीहरू प्रदान गर्न मद्दत गर्दछ।',
      },
      {
        title: 'सुरक्षित पूर्वाधार',
        body: 'योगदानले हामीलाई हाम्रा कक्षाकोठाहरू, पुस्तकालय र ध्यान कक्षहरू कायम राख्न र स्तरोन्नति गर्न अनुमति दिन्छ।',
      },
      {
        title: 'पौष्टिक खाना',
        body: 'हाम्रा विद्यार्थीहरूलाई ध्यान केन्द्रित गर्न र सिक्न ऊर्जा होस् भनेर हामी दैनिक स्वस्थ खाना प्रदान गर्छौं।',
      },
      {
        title: 'छात्रवृत्ति',
        body: 'तपाईंको समर्थनले कम आय भएका परिवारका बालबालिकाहरूको लागि उत्कृष्ट शिक्षा प्राप्त गर्न ढोका खोल्छ।',
      },
    ],
  },
  bo: {
    eyebrow: 'ཅིའི་ཕྱིར་སྦྱིན་པ་གཏོང་དགོས།',
    title1: 'ཁྱེད་ཀྱི་སྦྱིན་པ་ཆེན་པོས་',
    title2: 'མི་ཚེ་བསྒྱུར་བར་བྱེད།',
    cards: [
      {
        title: 'སྤུན་ཟླའི་ཤེས་ཡོན།',
        body: 'ཁྱེད་ཀྱི་སྦྱིན་པས་ང་ཚོར་དགེ་རྒན་ཚོ་བདམས་ཏེ་དེང་རབས་ཀྱི་སློབ་སྦྱོང་ཡོ་བྱད་མཁོ་སྤྲོད་བྱེད་པར་རོགས་རམ་བྱེད།',
      },
      {
        title: 'བདེ་འཇགས་ཀྱི་སྒྲིག་གཞི།',
        body: 'ཞབས་འདེགས་ཀྱིས་ང་ཚོར་སློབ་ཁང་དང་། དཔེ་མཛོད་ཁང་། སྒོམ་སྒྲུབ་ཁང་བཅས་ཉམས་གསོ་དང་ཡར་རྒྱས་གཏོང་བར་འཇུག',
      },
      {
        title: 'སྙིང་ཁམས་ལྡན་པའི་ཟས།',
        body: 'ང་ཚོས་སློབ་མ་ཚོར་ཉིན་རེའི་བདེ་ཐང་ལྡན་པའི་ཟས་མཁོ་སྤྲོད་བྱས་ཏེ་ཁོང་ཚོར་སློབ་སྦྱོང་ལ་དམིགས་པ་གཏོང་བའི་ནུས་པ་ཡོད་པར་བྱེད།',
      },
      {
        title: 'སློབ་སྦྱོང་གི་ཆེད་དུ་གནས་སྐྱིད།',
        body: 'ཁྱེད་ཀྱི་རྒྱབ་སྐྱོར་གྱིས་ཐོན་སྐྱེད་དམན་པའི་ཁྱིམ་ཚང་གི་བྱིས་པ་ཚོར་སྤུན་ཟླའི་ཤེས་ཡོན་ཐོབ་པའི་སྒོ་ཕྱེ་བར་བྱེད།',
      },
    ],
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): DonateWhyOverride {
  const result: DonateWhyOverride = {};

  (['eyebrow', 'title1', 'title2'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });

  if (Array.isArray(value.cards)) {
    result.cards = value.cards.map((entry) => {
      const item = isRecord(entry) ? entry : {};
      const card: WhyCardOverride = {};
      (['title', 'body'] as const).forEach((field) => {
        const text = asString(item[field]);
        if (text !== undefined) card[field] = text;
      });
      return card;
    });
  }

  return result;
}

export function getDonateWhyOverrides(): DonateWhyOverrides {
  const stored = readSiteContent().donateWhy;
  if (!isRecord(stored)) return {};

  const overrides: DonateWhyOverrides = {};
  DONATE_WHY_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getDonateWhyText(lang: ContentLang): DonateWhyText {
  const defaults = donateWhyDefaults[lang];
  const override = getDonateWhyOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    cards: Array.from({ length: WHY_CARD_COUNT }, (_, index) => {
      const saved = override.cards?.[index];
      const fallback = defaults.cards[index];
      return {
        title: saved?.title ?? fallback.title,
        body: saved?.body ?? fallback.body,
      };
    }),
  };
}

export function hasDonateWhyOverride(lang: ContentLang): boolean {
  return Object.keys(getDonateWhyOverrides()[lang] ?? {}).length > 0;
}

export function saveDonateWhyText(lang: ContentLang, text: DonateWhyText): boolean {
  const overrides = getDonateWhyOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    cards: text.cards.map((card) => ({ ...card })),
  };
  return writeSiteContent({ ...readSiteContent(), donateWhy: overrides });
}

export function resetDonateWhyText(lang: ContentLang): boolean {
  const overrides = getDonateWhyOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.donateWhy;
  else siteContent.donateWhy = overrides;
  return writeSiteContent(siteContent);
}