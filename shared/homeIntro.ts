import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { CONTENT_LANGUAGES, type ContentLang } from './languages';
export { CONTENT_UPDATED_EVENT };

export type HomeIntroField =
  | 'eyebrow'
  | 'title1'
  | 'title2'
  | 'p1'
  | 'p2'
  | 'quote'
  | 'p3'
  | 'btnMore'
  | 'imageLabel';

export type HomeIntroText = Record<HomeIntroField, string>;
export type HomeIntroOverrides = Partial<Record<ContentLang, Partial<HomeIntroText>>>;

export const HOME_INTRO_LANGUAGES = CONTENT_LANGUAGES;
export type { ContentLang };

export const homeIntroDefaults: Record<ContentLang, HomeIntroText> = {
  en: {
    eyebrow: 'Introduction',
    title1: 'Where wisdom',
    title2: 'meets learning.',
    p1: 'Located in the heart of the historic Buddhist community in Boudha-6, Kathmandu, Tharlam Manjushree Community School provides a unique education to approximately 85 students, seamlessly blending traditional Buddhist wisdom with secular academic learning.',
    p2: 'First established around 1997 as a monastic educational effort, our institution reached a significant milestone in 2024 when it was officially registered as a government-recognized community school. Today, we are proud to offer recognized government certification through Class 8, with ongoing progress toward expanding through Class 10 to provide our students with a complete secondary education foundation.',
    quote: '"Education must nurture both the mind and the heart."',
    p3: 'Our spiritual curriculum is led by our revered leaders—Principal Tenpa Gyaltsen, Ghen Gyaltsen, and Ghen Karma—who guide our students in daily mindfulness, traditional studies, and compassionate living.',
    btnMore: 'Learn More About Us',
    imageLabel: 'School Campus',
  },
  ne: {
    eyebrow: 'परिचय',
    title1: 'जहाँ ज्ञान',
    title2: 'सिकाइसँग भेटिन्छ।',
    p1: 'बौद्ध-६, काठमाडौंको ऐतिहासिक बौद्ध समुदायको हृदयमा अवस्थित थार्लाम मञ्जुश्री सामुदायिक विद्यालयले करिब ८५ विद्यार्थीलाई अद्वितीय शिक्षा प्रदान गर्दछ, जसले परम्परागत बौद्ध ज्ञानलाई धर्मनिरपेक्ष शैक्षिक सिकाइसँग सहजै मिसाउँछ।',
    p2: 'सन् १९९७ तिर मठको शैक्षिक प्रयासका रूपमा स्थापित, हाम्रो संस्थाले सन् २०२४ मा एक महत्त्वपूर्ण कोसेढुंगा हासिल गर्‍यो जब यो आधिकारिक रूपमा सरकारी मान्यता प्राप्त सामुदायिक विद्यालयका रूपमा दर्ता भयो। आज, हामी कक्षा ८ सम्म सरकारी प्रमाणपत्र प्रदान गर्न पाउँदा गर्व गर्छौं, र विद्यार्थीहरूलाई पूर्ण माध्यमिक शिक्षाको आधार प्रदान गर्न कक्षा १० सम्म विस्तार गर्ने प्रक्रिया निरन्तर जारी छ।',
    quote: '"शिक्षाले मन र हृदय दुवैको पोषण गर्नुपर्छ।"',
    p3: 'हाम्रो आध्यात्मिक पाठ्यक्रम हाम्रा आदरणीय नेतृत्वहरू—प्रधानाध्यापक तेन्पा ग्याल्त्सेन, गेन ग्याल्त्सेन र गेन कर्म—द्वारा निर्देशित छ, जसले विद्यार्थीहरूलाई दैनिक सजगता, परम्परागत अध्ययन र करुणामय जीवनमा मार्गदर्शन गर्नुहुन्छ।',
    btnMore: 'हाम्रोबारे थप जान्नुहोस्',
    imageLabel: 'विद्यालय परिसर',
  },
  bo: {
    eyebrow: 'ངོ་སྤྲོད།',
    title1: 'ཤེས་རབ་དང་',
    title2: 'སློབ་སྦྱོང་འཚོམས་པ།',
    p1: 'བོད་ཐ་༦ ཀ་ཐ་མན་དུ་རུ་གནས་པའི་བོད་བརྒྱུད་ནང་བསྟན་གྱི་སྤྱི་ཚོགས་རྩ་བ་ཡོད་པའི་ས་ཁུལ་དུ་གནས་པའི་ཐར་ལམ་མཉཛུཤྲཱི་སྤྱི་ཚོགས་སློབ་གྲྭས་སློབ་མ་བརྒྱ་ཕྲག་བརྒྱད་ཅུ་ལྷག་ལ་བོད་བརྒྱུད་ནང་བསྟན་གྱི་ཤེས་རབ་དང་འཇིག་རྟེན་གྱི་ཤེས་ཡོན་ཟུང་འབྲེལ་བྱས་པའི་ཁྱད་ཆོས་ལྡན་པའི་ཤེས་ཡོན་མཁོ་སྤྲོད་བྱེད་བཞིན་ཡོད།',
    p2: 'སྤྱི་ལོ་༡༩༩༧་ཙམ་ལ་དགོན་པའི་ཤེས་ཡོན་གྱི་བྱ་བ་ཞིག་ཡིན་པའི་ཚུལ་དུ་བཙུགས་པ་ནས། སྤྱི་ལོ་༢༠༢༤་ལ་གཞུང་གིས་ངོས་ལེན་བྱས་པའི་སྤྱི་ཚོགས་སློབ་གྲྭ་ཞིག་ཏུ་ཐོ་འགོད་བྱས་པ་ནི་ང་ཚོའི་ལོ་རྒྱུས་ཀྱི་མཚོན་རྟགས་གལ་ཆེན་ཞིག་ཡིན། དེ་རིང་ང་ཚོས་གཞུང་གིས་ངོས་ལེན་བྱས་པའི་ལག་འཁྱེར་སློབ་འབྲས་འཛིན་གྲྭ་བརྒྱད་པ་བར་མཁོ་སྤྲོད་བྱེད་བཞིན་ཡོད་ལ། སློབ་མ་ཚོ་ལ་ཆ་ཚང་བའི་འབྲིང་རིམ་གྱི་ཤེས་ཡོན་རྨང་གཞི་མཁོ་སྤྲོད་བྱེད་པའི་ཆེད་དུ་འཛིན་གྲྭ་བཅུ་པ་བར་རྒྱ་བསྐྱེད་བྱེད་བཞིན་ཡོད།',
    quote: '"ཤེས་ཡོན་གྱིས་བློ་དང་སྙིང་གཉིས་ཀ་གསོ་སྐྱོང་བྱེད་དགོས།"',
    p3: 'ང་ཚོའི་ཐུགས་ཀྱི་སློབ་གཞི་དེ་ང་ཚོའི་གུས་བཀུར་ཆེ་བའི་འགོ་ཁྲིད་པ་སློབ་དཔོན་ཆེན་པོ་བསྟན་པ་རྒྱལ་མཚན་དང་། རྒན་རྒྱལ་མཚན། རྒན་ཀརྨ་བཅས་ཀྱིས་ཁྲིད་པ་ལྟར། ཁོང་ཚོས་ང་ཚོའི་སློབ་མ་ཚོ་ལ་ཉིན་རེའི་དྲན་པ་དང་། སྲོལ་རྒྱུན་གྱི་སློབ་གཉེར། སྙིང་རྗེ་ལྡན་པའི་འཚོ་བ་བཅས་ལ་ཁྲིད་བཞིན་ཡོད།',
    btnMore: 'ང་ཚོའི་སྐོར་མང་ཙམ་ཤེས་པར་ཞུ།',
    imageLabel: 'སློབ་གྲྭའི་ར་བ།',
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

function pickText(value: Record<string, unknown>): Partial<HomeIntroText> {
  const result: Partial<HomeIntroText> = {};
  (Object.keys(homeIntroDefaults.en) as HomeIntroField[]).forEach((field) => {
    if (typeof value[field] === 'string') result[field] = value[field] as string;
  });
  return result;
}

export function getHomeIntroOverrides(): HomeIntroOverrides {
  const stored = readSiteContent().homeIntro;
  if (!isRecord(stored)) return {};

  if (typeof stored.eyebrow === 'string' || typeof stored.p1 === 'string') {
    return { en: pickText(stored) };
  }

  const overrides: HomeIntroOverrides = {};
  HOME_INTRO_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickText(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getHomeIntroText(lang: ContentLang): HomeIntroText {
  return { ...homeIntroDefaults[lang], ...(getHomeIntroOverrides()[lang] ?? {}) };
}

export function hasHomeIntroOverride(lang: ContentLang): boolean {
  return Object.keys(getHomeIntroOverrides()[lang] ?? {}).length > 0;
}

export function saveHomeIntroText(lang: ContentLang, text: HomeIntroText): boolean {
  const overrides = getHomeIntroOverrides();
  overrides[lang] = { ...text };
  return writeSiteContent({ ...readSiteContent(), homeIntro: overrides });
}

export function resetHomeIntroText(lang: ContentLang): boolean {
  const overrides = getHomeIntroOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.homeIntro;
  else siteContent.homeIntro = overrides;
  return writeSiteContent(siteContent);
}

const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/;

export function getHomeIntroImage(): string | null {
  const stored = readSiteContent().homeIntroImage;
  return typeof stored === 'string' && IMAGE_DATA_URL.test(stored) ? stored : null;
}

export function saveHomeIntroImage(dataUrl: string): boolean {
  if (!IMAGE_DATA_URL.test(dataUrl)) return false;
  return writeSiteContent({ ...readSiteContent(), homeIntroImage: dataUrl });
}

export function resetHomeIntroImage(): boolean {
  const siteContent = readSiteContent();
  delete siteContent.homeIntroImage;
  return writeSiteContent(siteContent);
}