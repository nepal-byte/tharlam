import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const DONATE_CTA_LANGUAGES = HOME_INTRO_LANGUAGES;

export interface DonateCtaText {
  title: string;
  body: string;
  btn: string;
}

export interface DonateCtaOverride {
  title?: string;
  body?: string;
  btn?: string;
}

export type DonateCtaOverrides = Partial<Record<ContentLang, DonateCtaOverride>>;

export const donateCtaDefaults: Record<ContentLang, DonateCtaText> = {
  en: {
    title: 'Want to donate?',
    body: 'Have questions about donation or want to know more about how your contribution helps? Reach out to us directly via WhatsApp for quick responses and detailed information.',
    btn: 'Chat on WhatsApp',
  },
  ne: {
    title: 'दान गर्न चाहनुहुन्छ?',
    body: 'दानको बारेमा प्रश्नहरू छन् वा तपाईंको योगदानले कसरी मद्दत गर्छ भन्ने बारे थप जान्न चाहनुहुन्छ? छिटो प्रतिक्रिया र विस्तृत जानकारीको लागि सिधै ह्वाट्सएप मार्फत हामीलाई सम्पर्क गर्नुहोस्।',
    btn: 'ह्वाट्सएपमा कुरा गर्नुहोस्',
  },
  bo: {
    title: 'སྦྱིན་པ་གཏོང་འདོད་ཡོད་པས།',
    body: 'སྦྱིན་པའི་སྐོར་ལ་དྲི་བ་ཡོད་པའམ་ཁྱེད་ཀྱི་ཞབས་འདེགས་ཀྱིས་ཇི་ལྟར་རོགས་རམ་བྱེད་པའི་སྐོར་མང་བ་ཤེས་འདོད་ཡོད་པས། མགྱོགས་པོར་ལན་དང་གནས་ཚུལ་ཞིབ་ཕྲ་ལ་ང་ཚོར་དངོས་སུ་ WhatsApp བརྒྱུད་ནས་འབྲེལ་བ་བྱོས།',
    btn: 'WhatsApp ལ་བཤད་གླེང་།',
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): DonateCtaOverride {
  const result: DonateCtaOverride = {};
  (['title', 'body', 'btn'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });
  return result;
}

export function getDonateCtaOverrides(): DonateCtaOverrides {
  const stored = readSiteContent().donateCta;
  if (!isRecord(stored)) return {};

  const overrides: DonateCtaOverrides = {};
  DONATE_CTA_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getDonateCtaText(lang: ContentLang): DonateCtaText {
  const defaults = donateCtaDefaults[lang];
  const override = getDonateCtaOverrides()[lang];
  if (!override) return defaults;

  return {
    title: override.title ?? defaults.title,
    body: override.body ?? defaults.body,
    btn: override.btn ?? defaults.btn,
  };
}

export function hasDonateCtaOverride(lang: ContentLang): boolean {
  return Object.keys(getDonateCtaOverrides()[lang] ?? {}).length > 0;
}

export function saveDonateCtaText(lang: ContentLang, text: DonateCtaText): boolean {
  const overrides = getDonateCtaOverrides();
  overrides[lang] = {
    title: text.title,
    body: text.body,
    btn: text.btn,
  };
  return writeSiteContent({ ...readSiteContent(), donateCta: overrides });
}

export function resetDonateCtaText(lang: ContentLang): boolean {
  const overrides = getDonateCtaOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.donateCta;
  else siteContent.donateCta = overrides;
  return writeSiteContent(siteContent);
}