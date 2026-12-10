import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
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

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): HomeHeroTextOverride {
  const result: HomeHeroTextOverride = {};

  (['applyLabel', 'exploreLabel'] as const).forEach((field) => {
    const text = asString(value[field]);
    if (text !== undefined) result[field] = text;
  });

  if (Array.isArray(value.stats)) {
    result.stats = value.stats.map((entry) => {
      const item = isRecord(entry) ? entry : {};
      const stat: HeroStatOverride = {};
      (['value', 'label'] as const).forEach((field) => {
        const text = asString(item[field]);
        if (text !== undefined) stat[field] = text;
      });
      return stat;
    });
  }

  return result;
}

export function getHomeHeroTextOverrides(): HomeHeroTextOverrides {
  const stored = readSiteContent().homeHeroText;
  if (!isRecord(stored)) return {};

  const overrides: HomeHeroTextOverrides = {};
  HOME_HERO_TEXT_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getHomeHeroText(lang: ContentLang): HomeHeroText {
  const defaults = homeHeroTextDefaults[lang];
  const override = getHomeHeroTextOverrides()[lang];
  if (!override) return defaults;

  return {
    applyLabel: override.applyLabel ?? defaults.applyLabel,
    exploreLabel: override.exploreLabel ?? defaults.exploreLabel,
    stats: Array.from({ length: STAT_COUNT }, (_, index) => {
      const saved = override.stats?.[index];
      const fallback = defaults.stats[index] ?? { value: '', label: '' };
      return {
        value: saved?.value ?? fallback.value,
        label: saved?.label ?? fallback.label,
      };
    }),
  };
}

export function hasHomeHeroTextOverride(lang: ContentLang): boolean {
  return Object.keys(getHomeHeroTextOverrides()[lang] ?? {}).length > 0;
}

export function saveHomeHeroText(lang: ContentLang, text: HomeHeroText): boolean {
  const overrides = getHomeHeroTextOverrides();
  overrides[lang] = {
    applyLabel: text.applyLabel,
    exploreLabel: text.exploreLabel,
    stats: text.stats.map((stat) => ({ ...stat })),
  };
  return writeSiteContent({ ...readSiteContent(), homeHeroText: overrides });
}

export function resetHomeHeroText(lang: ContentLang): boolean {
  const overrides = getHomeHeroTextOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.homeHeroText;
  else siteContent.homeHeroText = overrides;
  return writeSiteContent(siteContent);
}