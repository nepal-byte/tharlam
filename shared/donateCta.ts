import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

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
