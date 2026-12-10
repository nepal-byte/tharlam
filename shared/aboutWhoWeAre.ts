import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const ABOUT_WHO_WE_ARE_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface AboutWhoWeAreText {
  eyebrow: string;
  title: string;
  p1: string;
  p2: string;
  p3: string;
  imageLabel: string;
}

export interface AboutWhoWeAreOverride {
  eyebrow?: string;
  title?: string;
  p1?: string;
  p2?: string;
  p3?: string;
  imageLabel?: string;
}

export type AboutWhoWeAreOverrides = Partial<Record<ContentLang, AboutWhoWeAreOverride>>;

export const aboutWhoWeAreDefaults: Record<ContentLang, AboutWhoWeAreText> = {
  en: {
    eyebrow: 'Who We Are',
    title: 'A sanctuary of learning in the heart of the monastery.',
    p1: "Tharlam Manjushree Community School is a unique educational center nestled within the peaceful grounds of historic Tharlam Monastery in Boudha-6, Kathmandu. As an integral part of the monastery's living community, we combine a secular academic curriculum with the timeless wisdom of Sakya Buddhist traditions, creating an environment where children develop intellectually, morally, and spiritually.",
    p2: "Our school serves around 85 students from diverse backgrounds—bringing together local neighborhood children and young monastics under the gentle mentorship of 8 dedicated faculty members. We provide a strong academic foundation while nurturing each child's innate compassion, self-discipline, and natural curiosity.",
    p3: 'Named after Manjushree—the Bodhisattva of Wisdom—our school embodies the principle that learning should illuminate the intellect and awaken the heart. Every aspect of our community program is designed to harmonize academic growth with deep cultural roots and active kindness toward all.',
    imageLabel: 'School Campus',
  },
  ne: {
    eyebrow: 'हामी को हौं',
    title: 'गुम्बाको हृदयमा अवस्थित एउटा सिकाइको पवित्र स्थल।',
    p1: "थार्लम मञ्जुश्री सामुदायिक विद्यालय काठमाडौंको बौद्ध-६ मा रहेको ऐतिहासिक थार्लम गुम्बाको शान्त परिसरभित्र अवस्थित एउटा अद्वितीय शैक्षिक केन्द्र हो। गुम्बाको जीवित समुदायको एक अभिन्न अंगको रूपमा, हामी साक्य बौद्ध परम्पराको शाश्वत ज्ञानसँग धर्मनिरपेक्ष शैक्षिक पाठ्यक्रमलाई संयोजन गर्छौं, जसले बालबालिकालाई बौद्धिक, नैतिक र आध्यात्मिक रूपमा विकास गर्ने वातावरण सिर्जना गर्दछ।",
    p2: "हाम्रो विद्यालयले विविध पृष्ठभूमिका लगभग ८५ विद्यार्थीहरूलाई सेवा दिन्छ—स्थानीय छिमेकी बालबालिका र युवा गुम्बा-अभ्यासीहरूलाई ८ जना समर्पित शिक्षकहरूको कोमल मार्गदर्शनमा एकसाथ ल्याउँछ। हामी प्रत्येक बालबालिकाको जन्मजात करुणा, आत्म-अनुशासन र प्राकृतिक जिज्ञासालाई पोषण गर्दै बलियो शैक्षिक जग प्रदान गर्दछौं।",
    p3: 'मञ्जुश्री—ज्ञानका बोधिसत्वको नाममा राखिएको—हाम्रो विद्यालयले सिकाइले बुद्धिलाई उज्यालो पार्न र हृदयलाई जगाउनुपर्छ भन्ने सिद्धान्तलाई मूर्त रूप दिन्छ। हाम्रो सामुदायिक कार्यक्रमको प्रत्येक पक्ष शैक्षिक वृद्धिलाई गहिरो सांस्कृतिक जरा र सबैप्रति सक्रिय दयासँग मिलाउन डिजाइन गरिएको छ।',
    imageLabel: 'विद्यालय परिसर',
  },
  bo: {
    eyebrow: 'ང་ཚོ་སུ་ཡིན།',
    title: 'དགོན་པའི་སྙིང་པོར་གནས་པའི་སློབ་སྦྱོང་གི་གནས་དམ་པ།',
    p1: "ཐར་ལམ་མཉཛུཤྲཱི་སྤྱི་ཚོགས་སློབ་གྲྭ་ནི་ཁ་ཐི་མ་ན་དུ་བོད་ནཐ་སྟེང་༦པར་གནས་པའི་ལོ་རྒྱུས་ལྡན་པའི་ཐར་ལམ་དགོན་པའི་ཞི་བདེའི་ཁོར་ཡུག་ནང་དུ་གནས་པའི་ཁྱད་ཆོས་ལྡན་པའི་ཤེས་ཡོན་ལྟེ་གནས་ཤིག་ཡིན། དགོན་པའི་གནས་པའི་སྤྱི་ཚོགས་ཀྱི་ཆ་ཤས་གལ་ཆེན་ཞིག་ཡིན་པའི་ཆ་ནས། ང་ཚོས་འཇིག་རྟེན་གྱི་སློབ་གཞི་དང་ས་སྐྱའི་བོད་བརྒྱུད་ནང་བསྟན་གྱི་རྟག་བརྟན་གྱི་ཤེས་རབ་ཟུང་འབྲེལ་བྱས་ཏེ། བྱིས་པ་ཚོས་བློ་གྲོས་དང་། ཚུལ་ཁྲིམས། ཐུགས་ཀྱི་ཕྱོགས་ནས་འཕེལ་རྒྱས་འགྲོ་བའི་ཁོར་ཡུག་ཞིག་བཟོ་བཞིན་ཡོད།",
    p2: "ང་ཚོའི་སློབ་གྲྭས་རྒྱབ་ལྗོངས་སྣ་ཚོགས་ཀྱི་སློབ་མ་༨༥ཙམ་ལ་ཞབས་ཞུ་སྒྲུབ་བཞིན་ཡོད་པ་དང་། ཉེ་འདབས་ཀྱི་བྱིས་པ་དང་གཞོན་ནུའི་དགོན་པའི་སློབ་མ་ཚོ་དགེ་རྒན་༨ལགས་ཀྱི་བརྩེ་བའི་ལམ་སྟོན་འོག་ཏུ་མཉམ་དུ་འདུས་ཡོད། ང་ཚོས་བྱིས་པ་རེ་རེའི་ལྷན་སྐྱེས་ཀྱི་སྙིང་རྗེ་དང་། རང་ཉིད་ལ་ཁྲིམས་འཛིན། རང་བཞིན་གྱི་དོ་སྣང་བཅས་གསོ་སྐྱོང་བྱེད་པ་དང་ཆབས་ཅིག་སློབ་གཉེར་གྱི་རྨང་གཞི་བརྟན་པོ་ཞིག་མཁོ་སྤྲོད་བྱེད་བཞིན་ཡོད།",
    p3: 'མཉཛུཤྲཱི་—ཤེས་རབ་ཀྱི་བྱང་ཆུབ་སེམས་དཔའི་མཚན་ནས་བཏགས་པའི་—ང་ཚོའི་སློབ་གྲྭས་སློབ་སྦྱོང་གིས་བློ་གྲོས་གསལ་པོར་བྱེད་པ་དང་སྙིང་ལ་སད་པར་བྱེད་དགོས་པའི་རྩ་དོན་དེ་མཚོན་བྱེད་ཀྱི་ཡོད། ང་ཚོའི་སྤྱི་ཚོགས་ཀྱི་ལས་རིམ་གྱི་ཆ་རེ་རེ་ནི་སློབ་གཉེར་གྱི་འཕེལ་རྒྱས་དང་རིག་གནས་ཀྱི་རྩ་བ་ཟབ་མོ། ཐམས་ཅད་ལ་བྱམས་བརྩེ་ཡོད་པ་བཅས་མཐུན་སྒྲིག་བྱེད་པར་བཟོས་པ་ཡིན།',
    imageLabel: 'སློབ་གྲྭའི་ཁོར་ཡུག',
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): AboutWhoWeAreOverride {
  const result: AboutWhoWeAreOverride = {};
  (['eyebrow', 'title', 'p1', 'p2', 'p3', 'imageLabel'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });
  return result;
}

export function getAboutWhoWeAreOverrides(): AboutWhoWeAreOverrides {
  const stored = readSiteContent().aboutWhoWeAre;
  if (!isRecord(stored)) return {};

  const overrides: AboutWhoWeAreOverrides = {};
  ABOUT_WHO_WE_ARE_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getAboutWhoWeAreText(lang: ContentLang): AboutWhoWeAreText {
  const defaults = aboutWhoWeAreDefaults[lang];
  const override = getAboutWhoWeAreOverrides()[lang];
  if (!override) return defaults;

  return {
    eyebrow: override.eyebrow ?? defaults.eyebrow,
    title: override.title ?? defaults.title,
    p1: override.p1 ?? defaults.p1,
    p2: override.p2 ?? defaults.p2,
    p3: override.p3 ?? defaults.p3,
    imageLabel: override.imageLabel ?? defaults.imageLabel,
  };
}

export function hasAboutWhoWeAreOverride(lang: ContentLang): boolean {
  return Object.keys(getAboutWhoWeAreOverrides()[lang] ?? {}).length > 0;
}

export function saveAboutWhoWeAreText(lang: ContentLang, text: AboutWhoWeAreText): boolean {
  const overrides = getAboutWhoWeAreOverrides();
  overrides[lang] = {
    eyebrow: text.eyebrow,
    title: text.title,
    p1: text.p1,
    p2: text.p2,
    p3: text.p3,
    imageLabel: text.imageLabel,
  };
  return writeSiteContent({ ...readSiteContent(), aboutWhoWeAre: overrides });
}

export function resetAboutWhoWeAreText(lang: ContentLang): boolean {
  const overrides = getAboutWhoWeAreOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.aboutWhoWeAre;
  else siteContent.aboutWhoWeAre = overrides;
  return writeSiteContent(siteContent);
}

// ─────────────────────────────────────────────────────────────────────────────
// Who We Are Photo (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/;

export function getAboutWhoWeAreImage(): string | null {
  const stored = readSiteContent().aboutWhoWeAreImage;
  return typeof stored === 'string' && IMAGE_DATA_URL.test(stored) ? stored : null;
}

export function saveAboutWhoWeAreImage(dataUrl: string): boolean {
  if (!IMAGE_DATA_URL.test(dataUrl)) return false;
  return writeSiteContent({ ...readSiteContent(), aboutWhoWeAreImage: dataUrl });
}

export function resetAboutWhoWeAreImage(): boolean {
  const siteContent = readSiteContent();
  delete siteContent.aboutWhoWeAreImage;
  return writeSiteContent(siteContent);
}