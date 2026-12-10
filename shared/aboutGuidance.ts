import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const ABOUT_GUIDANCE_LANGUAGES = HOME_INTRO_LANGUAGES;
export const GUIDANCE_COUNT = 5;

export interface GuidanceItem {
  title: string;
  content: string;
}

export interface AboutGuidanceText {
  eyebrow: string;
  title1: string;
  title2: string;
  items: GuidanceItem[];
}

export interface GuidanceItemOverride {
  title?: string;
  content?: string;
}

export interface AboutGuidanceOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  items?: GuidanceItemOverride[];
}

export type AboutGuidanceOverrides = Partial<Record<ContentLang, AboutGuidanceOverride>>;

export const aboutGuidanceDefaults: Record<ContentLang, AboutGuidanceText> = {
  en: {
    eyebrow: 'Our Guidance',
    title1: 'What Guides',
    title2: 'Our Practice.',
    items: [
      {
        title: 'Compassionate Wisdom',
        content: 'We believe that true education must illuminate both the intellect and the heart. Every lesson is crafted to nurture a deep understanding of interdependence and the profound importance of acting with kindness toward all beings.',
      },
      {
        title: 'Sakya Tradition',
        content: 'Rooted in the ancient wisdom of the Sakya lineage, our curriculum integrates timeless spiritual values with modern academic excellence. We honor our heritage while preparing students for the complexities of the modern world.',
      },
      {
        title: 'Community & Service',
        content: 'A school is more than a building; it is a living community. We foster a strong sense of belonging and responsibility, teaching students that true success is measured by how we uplift and serve those around us.',
      },
      {
        title: 'Academic Excellence',
        content: 'We maintain rigorous academic standards, ensuring our students are equipped with the critical thinking skills and knowledge necessary to thrive in higher education and beyond. Secular subjects are taught with care and dedication.',
      },
      {
        title: 'Mindful Discipline',
        content: 'Discipline is not about restriction, but about cultivation. Through mindful practices and gentle guidance, we help students develop self-awareness, emotional resilience, and the inner clarity needed to navigate life\'s challenges.',
      },
    ],
  },
  ne: {
    eyebrow: 'हाम्रो मार्गदर्शन',
    title1: 'हाम्रो अभ्यासलाई',
    title2: 'केले मार्गदर्शन गर्छ।',
    items: [
      {
        title: 'करुणामय ज्ञान',
        content: 'हामी विश्वास गर्छौं कि साँचो शिक्षाले बुद्धि र हृदय दुवैलाई उज्यालो पार्नुपर्छ। प्रत्येक पाठ परस्पर निर्भरताको गहिरो बुझाइ र सबै प्राणीहरूप्रति दयाका साथ कार्य गर्ने गहिरो महत्त्वलाई पोषण गर्न तयार गरिएको हो।',
      },
      {
        title: 'साक्य परम्परा',
        content: 'साक्य वंशावलीको प्राचीन ज्ञानमा जरा गाडेको, हाम्रो पाठ्यक्रमले शाश्वत आध्यात्मिक मूल्यमान्यताहरूलाई आधुनिक शैक्षिक उत्कृष्टतासँग एकीकृत गर्दछ। हामी आफ्नो विरासतलाई सम्मान गर्दै विद्यार्थीहरूलाई आधुनिक संसारको जटिलताहरूको लागि तयार गर्छौं।',
      },
      {
        title: 'समुदाय र सेवा',
        content: 'विद्यालय भवन मात्र होइन; यो एक जीवित समुदाय हो। हामी अपनत्व र जिम्मेवारीको बलियो भावना विकास गर्छौं, विद्यार्थीहरूलाई सिकाउँछौं कि साँचो सफलता हामीले वरपरका मानिसहरूलाई कसरी उत्थान र सेवा गर्छौं भन्नेमा मापन गरिन्छ।',
      },
      {
        title: 'शैक्षिक उत्कृष्टता',
        content: 'हामी कठोर शैक्षिक मापदण्डहरू कायम राख्छौं, हाम्रा विद्यार्थीहरूलाई उच्च शिक्षामा र त्यसभन्दा बाहिर फस्टाउन आवश्यक आलोचनात्मक सोच कौशल र ज्ञानले सुसज्जित छौं भनी सुनिश्चित गर्दै। धर्मनिरपेक्ष विषयहरू हेरचाह र समर्पणका साथ सिकाइन्छ।',
      },
      {
        title: 'सचेत अनुशासन',
        content: 'अनुशासन प्रतिबन्धको बारेमा होइन, तर खेतीको बारेमा हो। सचेत अभ्यास र कोमल मार्गदर्शनको माध्यमबाट, हामी विद्यार्थीहरूलाई आत्म-जागरूकता, भावनात्मक लचिलोपन, र जीवनका चुनौतीहरू पार गर्न आवश्यक आन्तरिक स्पष्टता विकास गर्न मद्दत गर्छौं।',
      },
    ],
  },
  bo: {
    eyebrow: 'ང་ཚོའི་ལམ་སྟོན།',
    title1: 'ང་ཚོའི་ལག་ལེན་ལ་',
    title2: 'ཅིས་ལམ་སྟོན་བྱེད་པ།',
    items: [
      {
        title: 'སྙིང་རྗེ་ལྡན་པའི་ཤེས་རབ།',
        content: 'ང་ཚོས་ཤེས་ཡོན་གྱི་དོན་དངོས་ནི་བློ་དང་སྙིང་གཉིས་ཀ་གསལ་པོར་བྱེད་དགོས་པར་ཡིད་ཆེས་བྱེད། སློབ་ཚན་རེ་རེ་ནི་ཕན་ཚུན་བརྟེན་པའི་གོ་བ་ཟབ་མོ་དང་སེམས་ཅན་ཐམས་ཅད་ལ་བྱམས་བརྩེས་བྱ་བ་སྒྲུབ་པའི་གལ་ཆེན་པོ་གསོ་སྐྱོང་བྱེད་པར་བཟོས་པ་ཡིན།',
      },
      {
        title: 'ས་སྐྱའི་སྲོལ་རྒྱུན།',
        content: 'ས་སྐྱའི་བརྒྱུད་པའི་གནའ་བོའི་ཤེས་རབ་ལ་རྨང་གཞི་བཅོལ་བའི་ང་ཚོའི་སློབ་གཞིས་རྟག་བརྟན་གྱི་ཐུགས་ཀྱི་རིན་ཐང་དང་དེང་རབས་ཀྱི་སློབ་གཉེར་ཕུལ་དུ་བྱུང་བ་ཟུང་འབྲེལ་བྱེད། ང་ཚོས་རང་གི་བཞག་གཞིར་གུས་བཀུར་ཞུ་བ་དང་ཆབས་ཅིག་སློབ་མ་ཚོ་དེང་རབས་ཀྱི་འཛམ་གླིང་གི་རྙོག་དྲ་ཅན་གྱི་གནས་ཚུལ་ལ་གྲ་སྒྲིག་བྱེད་བཞིན་ཡོད།',
      },
      {
        title: 'སྤྱི་ཚོགས་དང་ཞབས་ཞུ།',
        content: 'སློབ་གྲྭ་ནི་ཁང་པ་ཙམ་མིན་པར་གནས་པའི་སྤྱི་ཚོགས་ཤིག་ཡིན། ང་ཚོས་འབྲེལ་བ་དང་འགན་འཁྲིའི་ཚོར་བ་བརྟན་པོ་གསོ་སྐྱོང་བྱེད་པ་དང་། སློབ་མ་ཚོ་ལ་ཐོབ་པའི་གྲུབ་འབྲས་ཀྱི་དོན་དངོས་དེ་ང་ཚོས་ཉེ་འཁོར་གྱི་མི་ཚོར་ཇི་ལྟར་ཕན་འདེབས་དང་ཞབས་ཞུ་བྱེད་པ་དེས་ཚད་འཇལ་བྱེད་པར་སློབ་སྟོན་བྱེད།',
      },
      {
        title: 'སློབ་གཉེར་ཕུལ་དུ་བྱུང་བ།',
        content: 'ང་ཚོས་སློབ་གཉེར་གྱི་ཚད་གཞི་དམ་པོར་འཛིན་པ་དང་། ང་ཚོའི་སློབ་མ་ཚོ་མཐོ་རིམ་སློབ་གསོ་དང་དེ་ལས་ཕར་དུ་འཕེལ་རྒྱས་འགྲོ་བར་དགོས་པའི་བསམ་བློ་གསལ་པོའི་ནུས་པ་དང་ཤེས་བྱས་མཁོ་སྤྲོད་བྱས་ཡོད་པར་ཁག་ཐེག་བྱེད། འཇིག་རྟེན་གྱི་ཆོས་ཚན་ཚོ་བརྩེ་བ་དང་གོང་འཕེལ་གྱིས་སློབ་སྟོན་བྱེད།',
      },
      {
        title: 'དྲན་པ་ལྡན་པའི་ཁྲིམས་ལུགས།',
        content: 'ཁྲིམས་ལུགས་ནི་བཀག་སྡོམ་གྱི་སྐོར་མིན་པར་གསོ་སྐྱོང་གི་སྐོར་ཡིན། དྲན་པ་ལྡན་པའི་ལག་ལེན་དང་བརྩེ་བའི་ལམ་སྟོན་བརྒྱུད་ནས། ང་ཚོས་སློབ་མ་ཚོ་ལ་རང་ཉིད་ཤེས་པ་དང་། སྤོབས་པའི་བཟོད་པ། མི་ཚེའི་འཐབ་རྩོད་ཀྱི་བར་ནས་བསྐྱོད་པར་དགོས་པའི་ནང་གི་གསལ་བ་བཅས་འཕེལ་རྒྱས་གཏོང་བར་རོགས་རམ་བྱེད།',
      },
    ],
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): AboutGuidanceOverride {
  const result: AboutGuidanceOverride = {};

  (['eyebrow', 'title1', 'title2'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });

  if (Array.isArray(value.items)) {
    result.items = value.items.map((entry) => {
      const item = isRecord(entry) ? entry : {};
      const guidance: GuidanceItemOverride = {};
      (['title', 'content'] as const).forEach((field) => {
        const text = asString(item[field]);
        if (text !== undefined) guidance[field] = text;
      });
      return guidance;
    });
  }

  return result;
}

export function getAboutGuidanceOverrides(): AboutGuidanceOverrides {
  const stored = readSiteContent().aboutGuidance;
  if (!isRecord(stored)) return {};

  const overrides: AboutGuidanceOverrides = {};
  ABOUT_GUIDANCE_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getAboutGuidanceText(lang: ContentLang): AboutGuidanceText {
  const defaults = aboutGuidanceDefaults[lang];
  const override = getAboutGuidanceOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    items: Array.from({ length: GUIDANCE_COUNT }, (_, index) => {
      const saved = override.items?.[index];
      const fallback = defaults.items[index];
      return {
        title: saved?.title ?? fallback.title,
        content: saved?.content ?? fallback.content,
      };
    }),
  };
}

export function hasAboutGuidanceOverride(lang: ContentLang): boolean {
  return Object.keys(getAboutGuidanceOverrides()[lang] ?? {}).length > 0;
}

export function saveAboutGuidanceText(lang: ContentLang, text: AboutGuidanceText): boolean {
  const overrides = getAboutGuidanceOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    items: text.items.map((item) => ({ ...item })),
  };
  return writeSiteContent({ ...readSiteContent(), aboutGuidance: overrides });
}

export function resetAboutGuidanceText(lang: ContentLang): boolean {
  const overrides = getAboutGuidanceOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.aboutGuidance;
  else siteContent.aboutGuidance = overrides;
  return writeSiteContent(siteContent);
}