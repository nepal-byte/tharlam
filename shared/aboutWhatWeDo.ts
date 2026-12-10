import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const ABOUT_WHAT_WE_DO_LANGUAGES = HOME_INTRO_LANGUAGES;
export const PILLAR_COUNT = 4;
export const ITEM_COUNT = 4;

export interface WhatWeDoItem {
  heading: string;
  content: string;
}

export interface WhatWeDoPillar {
  title: string;
  items: WhatWeDoItem[];
}

export interface AboutWhatWeDoText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  pillars: WhatWeDoPillar[];
}

export interface ItemOverride {
  heading?: string;
  content?: string;
}

export interface PillarOverride {
  title?: string;
  items?: ItemOverride[];
}

export interface AboutWhatWeDoOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  body?: string;
  pillars?: PillarOverride[];
}

export type AboutWhatWeDoOverrides = Partial<Record<ContentLang, AboutWhatWeDoOverride>>;

export const aboutWhatWeDoDefaults: Record<ContentLang, AboutWhatWeDoText> = {
  en: {
    eyebrow: 'What We Do',
    title1: 'Holistic Education',
    title2: 'for the Whole Child.',
    body: 'Our approach integrates four pillars of development to nurture well-rounded individuals.',
    pillars: [
      {
        title: 'Academic Excellence',
        items: [
          { heading: 'Modern Curriculum', content: 'We provide a rigorous secular education that meets national standards, preparing students for higher education and future careers.' },
          { heading: 'Language Skills', content: 'Students master English, Nepali, and Tibetan, equipping them to communicate effectively in local and global contexts.' },
          { heading: 'Critical Thinking', content: 'Our classrooms emphasize inquiry, problem-solving, and independent thought, nurturing curious minds.' },
          { heading: 'Technology Integration', content: 'We introduce students to modern tools and digital literacy in an age-appropriate and responsible manner.' },
        ],
      },
      {
        title: 'Spiritual & Moral Growth',
        items: [
          { heading: 'Buddhist Values', content: 'Rooted in the Sakya tradition, daily practice and teachings help students cultivate inner peace, compassion, and ethical conduct.' },
          { heading: 'Mindfulness Training', content: 'Guided meditation and reflection foster emotional resilience, self-awareness, and concentration.' },
          { heading: 'Cultural Heritage', content: 'Students learn the rich history, rituals, and philosophy of Tibetan Buddhism, keeping ancient wisdom alive.' },
          { heading: 'Character Development', content: 'We emphasize honesty, respect, and kindness, shaping students into responsible and caring individuals.' },
        ],
      },
      {
        title: 'Community & Service',
        items: [
          { heading: 'Engaged Citizenship', content: 'Students participate in community service projects, learning the value of giving back and contributing to society.' },
          { heading: 'Local Partnerships', content: 'We collaborate with local organizations and families to create a supportive network for our students.' },
          { heading: 'Environmental Stewardship', content: 'Eco-friendly practices and environmental education encourage students to care for the planet.' },
          { heading: 'Global Awareness', content: 'Through exchange programs and global connections, students develop an understanding of diverse cultures.' },
        ],
      },
      {
        title: 'Creative & Physical Arts',
        items: [
          { heading: 'Visual & Performing Arts', content: 'Art, music, and dance provide students with outlets for self-expression and creativity.' },
          { heading: 'Sports & Fitness', content: 'Regular physical education promotes health, teamwork, and discipline.' },
          { heading: 'Public Speaking', content: 'Debates and presentations build confidence and communication skills.' },
          { heading: 'Extracurriculars', content: 'Clubs and activities allow students to explore their interests beyond the classroom.' },
        ],
      },
    ],
  },
  ne: {
    eyebrow: 'हामी के गर्छौं',
    title1: 'समग्र शिक्षा',
    title2: 'सम्पूर्ण बालबालिकाका लागि।',
    body: 'हाम्रो दृष्टिकोणले सर्वाङ्गीण व्यक्तिहरूको पोषण गर्न विकासका चार स्तम्भहरूलाई एकीकृत गर्दछ।',
    pillars: [
      {
        title: 'शैक्षिक उत्कृष्टता',
        items: [
          { heading: 'आधुनिक पाठ्यक्रम', content: 'हामी राष्ट्रिय मापदण्ड पूरा गर्ने कठोर धर्मनिरपेक्ष शिक्षा प्रदान गर्छौं, विद्यार्थीहरूलाई उच्च शिक्षा र भविष्यको करियरको लागि तयार पार्दै।' },
          { heading: 'भाषा सीप', content: 'विद्यार्थीहरूले अंग्रेजी, नेपाली र तिब्बती भाषामा महारत हासिल गर्छन्, स्थानीय र विश्वव्यापी सन्दर्भमा प्रभावकारी रूपमा सञ्चार गर्न सक्षम बनाउँछ।' },
          { heading: 'आलोचनात्मक सोच', content: 'हाम्रा कक्षाकोठाहरूले जिज्ञासा, समस्या समाधान र स्वतन्त्र विचारमा जोड दिन्छन्, जिज्ञासु दिमागहरूको पोषण गर्दै।' },
          { heading: 'प्रविधि एकीकरण', content: 'हामी विद्यार्थीहरूलाई आधुनिक उपकरण र डिजिटल साक्षरतासँग परिचित गराउँछौं।' },
        ],
      },
      {
        title: 'आध्यात्मिक र नैतिक विकास',
        items: [
          { heading: 'बौद्ध मूल्यहरू', content: 'साक्य परम्परामा जरा गाडेको, दैनिक अभ्यास र शिक्षाहरूले विद्यार्थीहरूलाई आन्तरिक शान्ति, करुणा र नैतिक आचरण विकास गर्न मद्दत गर्दछ।' },
          { heading: 'सचेतना प्रशिक्षण', content: 'निर्देशित ध्यान र प्रतिबिम्बले भावनात्मक लचिलोपन, आत्म-जागरूकता र एकाग्रतालाई बढावा दिन्छ।' },
          { heading: 'सांस्कृतिक सम्पदा', content: 'विद्यार्थीहरूले तिब्बती बौद्ध धर्मको समृद्ध इतिहास, अनुष्ठान र दर्शन सिक्छन्।' },
          { heading: 'चरित्र विकास', content: 'हामी इमानदारी, सम्मान र दयालुतामा जोड दिन्छौं, विद्यार्थीहरूलाई जिम्मेवार र हेरचाह गर्ने व्यक्तिहरूमा आकार दिँदै।' },
        ],
      },
      {
        title: 'समुदाय र सेवा',
        items: [
          { heading: 'संलग्न नागरिकता', content: 'विद्यार्थीहरूले सामुदायिक सेवा परियोजनाहरूमा भाग लिन्छन्, फिर्ता दिने र समाजमा योगदान गर्ने मूल्य सिक्छन्।' },
          { heading: 'स्थानीय साझेदारी', content: 'हामी विद्यार्थीहरूको लागि सहयोगी नेटवर्क सिर्जना गर्न स्थानीय संस्थाहरू र परिवारहरूसँग सहकार्य गर्छौं।' },
          { heading: 'वातावरणीय संरक्षण', content: 'पर्यावरण मैत्री अभ्यास र वातावरणीय शिक्षाले विद्यार्थीहरूलाई ग्रहको ख्याल राख्न प्रोत्साहित गर्दछ।' },
          { heading: 'विश्वव्यापी सचेतना', content: 'आदानप्रदान कार्यक्रम र विश्वव्यापी सम्पर्कहरू मार्फत, विद्यार्थीहरूले विविध संस्कृतिहरूको बुझाइ विकास गर्छन्।' },
        ],
      },
      {
        title: 'रचनात्मक र शारीरिक कला',
        items: [
          { heading: 'दृश्य र प्रदर्शन कला', content: 'कला, संगीत र नृत्यले विद्यार्थीहरूलाई आत्म-अभिव्यक्ति र रचनात्मकताको लागि आउटलेट प्रदान गर्दछ।' },
          { heading: 'खेलकुद र फिटनेस', content: 'नियमित शारीरिक शिक्षाले स्वास्थ्य, टिमवर्क र अनुशासनलाई बढावा दिन्छ।' },
          { heading: 'सार्वजनिक बोल्ने', content: 'बहस र प्रस्तुतीकरणले आत्मविश्वास र संचार कौशल निर्माण गर्दछ।' },
          { heading: 'पाठ्यक्रम बाहिरका गतिविधिहरू', content: 'क्लब र गतिविधिहरूले विद्यार्थीहरूलाई कक्षाकोठा बाहिर आफ्ना रुचिहरू अन्वेषण गर्न अनुमति दिन्छ।' },
        ],
      },
    ],
  },
  bo: {
    eyebrow: 'ང་ཚོས་ཅི་བྱེད་པ།',
    title1: 'ཆ་ཚང་བའི་ཤེས་ཡོན།',
    title2: 'བྱིས་པ་ཆ་ཚང་བ་ལ།',
    body: 'ང་ཚོའི་ཐབས་ལམ་གྱིས་འཕེལ་རྒྱས་ཀྱི་ཀ་བ་བཞི་ཟུང་འབྲེལ་བྱས་ཏེ་མི་སྣ་ཆ་ཚང་བ་གསོ་སྐྱོང་བྱེད།',
    pillars: [
      {
        title: 'སློབ་གཉེར་ཕུལ་དུ་བྱུང་བ།',
        items: [
          { heading: 'དེང་རབས་ཀྱི་སློབ་གཞི།', content: 'ང་ཚོས་རྒྱལ་ཁབ་ཀྱི་ཚད་གཞི་ལ་མཐུན་པའི་འཇིག་རྟེན་གྱི་ཤེས་ཡོན་དམ་པོ་ཞིག་མཁོ་སྤྲོད་བྱེད་པ་དང་། སློབ་མ་ཚོ་མཐོ་རིམ་སློབ་གསོ་དང་མ་འོངས་པའི་ལས་རིགས་ལ་གྲ་སྒྲིག་བྱེད།' },
          { heading: 'སྐད་ཡིག་གི་ནུས་པ།', content: 'སློབ་མ་ཚོས་དབྱིན་ཇི་དང་། བལ་པོ། བོད་ཡིག་བཅས་ལ་ཁྱད་འཕགས་ཐོབ་སྟེ། ས་གནས་དང་འཛམ་གླིང་གི་ཁོར་ཡུག་ནང་འབྲེལ་བ་བྱེད་ཐུབ།' },
          { heading: 'དཔྱད་བསྡུར་གྱི་བསམ་བློ།', content: 'ང་ཚོའི་སློབ་ཁང་ནང་དྲི་བ་དང་། གནད་དོན་གཅོད་པ། རང་དབང་གི་བསམ་བློ་བཅས་ལ་གཙོ་བོར་བཀོད་དེ་བློ་གསར་པ་ཚོ་གསོ་སྐྱོང་བྱེད།' },
          { heading: 'ལག་རྩལ་གྱི་ཟུང་འབྲེལ།', content: 'ང་ཚོས་སློབ་མ་ཚོ་དེང་རབས་ཀྱི་ཡོ་བྱད་དང་གློག་ཀླད་ཀྱི་ཤེས་ཡོན་དང་འཕྲད་སྤྲོད་བྱེད།' },
        ],
      },
      {
        title: 'ཐུགས་ཀྱི་དང་ཚུལ་ཁྲིམས་ཀྱི་འཕེལ་རྒྱས།',
        items: [
          { heading: 'ནང་བསྟན་གྱི་རིན་ཐང་།', content: 'ས་སྐྱའི་སྲོལ་རྒྱུན་ལ་རྨང་གཞི་བཅོལ་བའི་ཉིན་རེའི་ལག་ལེན་དང་བསྟན་བཅོས་ཀྱིས་སློབ་མ་ཚོ་ནང་གི་ཞི་བདེ་དང་། སྙིང་རྗེ། ཚུལ་ཁྲིམས་ཀྱི་སྤྱོད་པ་བཅས་གསོ་སྐྱོང་བྱེད་པར་རོགས་རམ་བྱེད།' },
          { heading: 'དྲན་པ་ལྡན་པའི་སྦྱོང་བརྡར།', content: 'ལམ་སྟོན་བྱས་པའི་སྒོམ་སྒྲུབ་དང་བསམ་གཞིག་གིས་སྤོབས་པའི་བཟོད་པ་དང་། རང་ཉིད་ཤེས་པ། ཏིང་ངེ་འཛིན་བཅས་གསོ་སྐྱོང་བྱེད།' },
          { heading: 'རིག་གནས་ཀྱི་བཞག་གཞི།', content: 'སློབ་མ་ཚོས་བོད་བརྒྱུད་ནང་བསྟན་གྱི་ལོ་རྒྱུས་དང་། ཆོ་ག ཕི་ལོ་སོ་ཕི་བཅས་སློབ་སྦྱོང་བྱས་ཏེ་གནའ་བོའི་ཤེས་རབ་གསོན་པོར་འཛིན་པར་བྱེད།' },
          { heading: 'མི་སྣའི་འཕེལ་རྒྱས།', content: 'ང་ཚོས་དྲང་བདེན་དང་། གུས་བཀུར། བྱམས་བརྩེ་བཅས་ལ་གཙོ་བོར་བཀོད་དེ་སློབ་མ་ཚོ་འགན་འཁྲི་ལྡན་པ་དང་བརྩེ་བ་ལྡན་པའི་མི་སྣར་བསྒྱུར་བཞིན་ཡོད།' },
        ],
      },
      {
        title: 'སྤྱི་ཚོགས་དང་ཞབས་ཞུ།',
        items: [
          { heading: 'འབྲེལ་ཡོད་ཀྱི་མི་སེར།', content: 'སློབ་མ་ཚོས་སྤྱི་ཚོགས་ཀྱི་ཞབས་ཞུའི་ལས་གཞི་ནང་མཉམ་ཞུགས་བྱས་ཏེ་ཕར་སྤྲོད་དང་སྤྱི་ཚོགས་ལ་ཕན་འདེབས་བྱེད་པའི་རིན་ཐང་སློབ་སྦྱོང་བྱེད།' },
          { heading: 'ས་གནས་ཀྱི་མཉམ་ལས།', content: 'ང་ཚོས་སློབ་མ་ཚོའི་ཆེད་དུ་རྒྱབ་སྐྱོར་གྱི་དྲ་བ་བཟོ་བར་ས་གནས་ཀྱི་ཚོགས་པ་དང་ཁྱིམ་ཚང་བཅས་དང་མཉམ་ལས་བྱེད།' },
          { heading: 'ཁོར་ཡུག་སྲུང་སྐྱོབ།', content: 'ཁོར་ཡུག་ལ་མཐུན་པའི་ལག་ལེན་དང་ཁོར་ཡུག་གི་ཤེས་ཡོན་གྱིས་སློབ་མ་ཚོ་འཛམ་གླིང་ལ་བདག་སྐྱོང་བྱེད་པར་སྐུལ་མ་བྱེད།' },
          { heading: 'འཛམ་གླིང་གི་ཤེས་པ།', content: 'བརྗེ་རེས་ཀྱི་ལས་རིམ་དང་འཛམ་གླིང་གི་འབྲེལ་བ་བརྒྱུད་ནས་སློབ་མ་ཚོས་རིག་གནས་སྣ་ཚོགས་ཀྱི་གོ་བ་འཕེལ་རྒྱས་གཏོང་བར་བྱེད།' },
        ],
      },
      {
        title: 'གསར་གཏོད་དང་ལུས་པོའི་སྒྱུ་རྩལ།',
        items: [
          { heading: 'མཐོང་སྣང་དང་སྟོན་པའི་སྒྱུ་རྩལ།', content: 'རི་མོ་དང་། རོལ་མོ། ཞབས་བྲོ་བཅས་ཀྱིས་སློབ་མ་ཚོ་ལ་རང་ཉིད་བརྗོད་པ་དང་གསར་གཏོད་ཀྱི་སྒོ་སྤྲོད།' },
          { heading: 'རྩེད་མོ་དང་ལུས་པོའི་བདེ་ཐང་།', content: 'དུས་རྒྱུན་གྱི་ལུས་པོའི་ཤེས་ཡོན་གྱིས་བདེ་ཐང་དང་། ཚོགས་པའི་ལས་རིགས། ཁྲིམས་ལུགས་བཅས་ལ་སྐུལ་མ་བྱེད།' },
          { heading: 'མི་མང་གི་སྐད་ཆ།', content: 'དཔྱད་གླེང་དང་སྟོན་པ་བཅས་ཀྱིས་ཡིད་ཆེས་དང་འབྲེལ་བའི་ནུས་པ་འཕེལ་རྒྱས་གཏོང་བར་བྱེད།' },
          { heading: 'སློབ་གཞི་ཕྱིའི་བྱ་བ།', content: 'ཚོགས་པ་དང་བྱ་བ་བཅས་ཀྱིས་སློབ་མ་ཚོ་སློབ་ཁང་ཕྱིའི་དོ་སྣང་ཚོར་བར་ཞིབ་འཇུག་བྱེད་པར་འཇུག' },
        ],
      },
    ],
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): AboutWhatWeDoOverride {
  const result: AboutWhatWeDoOverride = {};

  (['eyebrow', 'title1', 'title2', 'body'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });

  if (Array.isArray(value.pillars)) {
    result.pillars = value.pillars.map((entry) => {
      const item = isRecord(entry) ? entry : {};
      const pillar: PillarOverride = {};
      const title = asString(item.title);
      if (title !== undefined) pillar.title = title;

      if (Array.isArray(item.items)) {
        pillar.items = item.items.map((itemEntry) => {
          const i = isRecord(itemEntry) ? itemEntry : {};
          const itm: ItemOverride = {};
          (['heading', 'content'] as const).forEach((field) => {
            const text = asString(i[field]);
            if (text !== undefined) itm[field] = text;
          });
          return itm;
        });
      }
      return pillar;
    });
  }

  return result;
}

export function getAboutWhatWeDoOverrides(): AboutWhatWeDoOverrides {
  const stored = readSiteContent().aboutWhatWeDo;
  if (!isRecord(stored)) return {};

  const overrides: AboutWhatWeDoOverrides = {};
  ABOUT_WHAT_WE_DO_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getAboutWhatWeDoText(lang: ContentLang): AboutWhatWeDoText {
  const defaults = aboutWhatWeDoDefaults[lang];
  const override = getAboutWhatWeDoOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title1: override.title1 ?? defaults.title1,
    title2: override.title2 ?? defaults.title2,
    body: override.body ?? defaults.body,
    pillars: Array.from({ length: PILLAR_COUNT }, (_, index) => {
      const saved = override.pillars?.[index];
      const fallback = defaults.pillars[index];
      return {
        title: saved?.title ?? fallback.title,
        items: Array.from({ length: ITEM_COUNT }, (_, itemIndex) => {
          const savedItem = saved?.items?.[itemIndex];
          const fallbackItem = fallback.items[itemIndex];
          return {
            heading: savedItem?.heading ?? fallbackItem.heading,
            content: savedItem?.content ?? fallbackItem.content,
          };
        }),
      };
    }),
  };
}

export function hasAboutWhatWeDoOverride(lang: ContentLang): boolean {
  return Object.keys(getAboutWhatWeDoOverrides()[lang] ?? {}).length > 0;
}

export function saveAboutWhatWeDoText(lang: ContentLang, text: AboutWhatWeDoText): boolean {
  const overrides = getAboutWhatWeDoOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title1: text.title1,
    title2: text.title2,
    body: text.body,
    pillars: text.pillars.map((pillar) => ({
      title: pillar.title,
      items: pillar.items.map((item) => ({ ...item })),
    })),
  };
  return writeSiteContent({ ...readSiteContent(), aboutWhatWeDo: overrides });
}

export function resetAboutWhatWeDoText(lang: ContentLang): boolean {
  const overrides = getAboutWhatWeDoOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.aboutWhatWeDo;
  else siteContent.aboutWhatWeDo = overrides;
  return writeSiteContent(siteContent);
}