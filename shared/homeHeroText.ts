import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export type { ContentLang };

export const HOME_HERO_TEXT_LANGUAGES = HOME_INTRO_LANGUAGES;

/** Fixed number of stats shown in the bar. */
export const STAT_COUNT = 4;

export interface HeroStat {
  value: string;
  label: string;
}

export interface HomeHeroText {
  applyLabel: string;
  exploreLabel: string;
  stats: HeroStat[];
}

export interface HeroStatOverride {
  value?: string;
  label?: string;
}

export interface HomeHeroTextOverride {
  applyLabel?: string;
  exploreLabel?: string;
  stats?: HeroStatOverride[];
}

export type HomeHeroTextOverrides = Partial<Record<ContentLang, HomeHeroTextOverride>>;

export const homeHeroTextDefaults: Record<ContentLang, HomeHeroText> = {
  en: {
    applyLabel: 'Apply Now',
    exploreLabel: 'Explore School',
    stats: [
      { value: '85+', label: 'Students' },
      { value: '25+', label: 'Years' },
      { value: '8', label: 'Teachers' },
      { value: '21', label: 'Districts' },
    ],
  },
  ne: {
    applyLabel: 'भर्नाका लागि आवेदन',
    exploreLabel: 'विद्यालय हेर्नुहोस्',
    stats: [
      { value: '८५+', label: 'विद्यार्थी' },
      { value: '२५+', label: 'वर्ष' },
      { value: '८', label: 'शिक्षक' },
      { value: '२१', label: 'जिल्ला' },
    ],
  },
  bo: {
    applyLabel: 'ཐོ་འགོད་ཞུ་བ།',
    exploreLabel: 'སློབ་གྲྭར་ལྟ་བ།',
    stats: [
      { value: '༨༥+', label: 'སློབ་མ།' },
      { value: '༢༥+', label: 'ལོ།' },
      { value: '༨', label: 'དགེ་རྒན།' },
      { value: '༢༡', label: 'རྫོང་ཁག' },
    ],
  },
};
