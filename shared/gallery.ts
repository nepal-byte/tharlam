import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const GALLERY_LANGUAGES = HOME_INTRO_LANGUAGES;
export const GALLERY_ITEM_COUNT = 24;

export const CATEGORY_KEYS = ['all', 'campus', 'events', 'classrooms', 'activities', 'ceremonies', 'sports', 'arts'] as const;
export type CategoryKey = typeof CATEGORY_KEYS[number];

// Static layout configs based on your frontend code
export const GALLERY_ITEMS_CONFIG = [
  { key: 'mainBuilding', categoryKey: 'campus', size: 'large' },
  { key: 'morningAssembly', categoryKey: 'ceremonies', size: 'small' },
  { key: 'scienceClass', categoryKey: 'classrooms', size: 'small' },
  { key: 'sportsDay', categoryKey: 'sports', size: 'small' },
  { key: 'meditationHall', categoryKey: 'campus', size: 'small' },
  { key: 'artExhibition', categoryKey: 'arts', size: 'large' },
  { key: 'library', categoryKey: 'campus', size: 'small' },
  { key: 'annualDay', categoryKey: 'events', size: 'small' },
  { key: 'mathematicsClass', categoryKey: 'classrooms', size: 'small' },
  { key: 'prayerCeremony', categoryKey: 'ceremonies', size: 'small' },
  { key: 'computerLab', categoryKey: 'classrooms', size: 'large' },
  { key: 'communityService', categoryKey: 'activities', size: 'small' },
  { key: 'playground', categoryKey: 'sports', size: 'small' },
  { key: 'culturalProgram', categoryKey: 'events', size: 'small' },
  { key: 'yogaSession', categoryKey: 'activities', size: 'small' },
  { key: 'graduation', categoryKey: 'ceremonies', size: 'small' },
  { key: 'diningHall', categoryKey: 'campus', size: 'small' },
  { key: 'artWorkshop', categoryKey: 'arts', size: 'small' },
  { key: 'basketballGame', categoryKey: 'sports', size: 'small' },
  { key: 'monasteryVisit', categoryKey: 'activities', size: 'large' },
  { key: 'musicClass', categoryKey: 'arts', size: 'small' },
  { key: 'scienceLab', categoryKey: 'classrooms', size: 'small' },
  { key: 'gardenArea', categoryKey: 'campus', size: 'small' },
  { key: 'festivalCelebration', categoryKey: 'events', size: 'small' },
] as const;

export interface GalleryHeroText {
  eyebrow: string;
  title1: string;
  title2: string;
  body: string;
  imageLabel: string;
}

export interface GalleryText {
  hero: GalleryHeroText;
  categories: Record<CategoryKey, string>;
  items: string[]; // 24 item names
}

export interface GalleryHeroOverride {
  eyebrow?: string;
  title1?: string;
  title2?: string;
  body?: string;
  imageLabel?: string;
}

export interface GalleryOverride {
  hero?: GalleryHeroOverride;
  categories?: Partial<Record<CategoryKey, string>>;
  items?: (string | undefined)[];
}

export type GalleryOverrides = Partial<Record<ContentLang, GalleryOverride>>;

export const galleryDefaults: Record<ContentLang, GalleryText> = {
  en: {
    hero: {
      eyebrow: 'Gallery',
      title1: 'Moments from',
      title2: 'our community.',
      body: 'Explore our campus, events, and the vibrant life at Tharlam Manjushree Community School through these glimpses of our daily journey.',
      imageLabel: 'School Campus',
    },
    categories: {
      all: 'All',
      campus: 'Campus',
      events: 'Events',
      classrooms: 'Classrooms',
      activities: 'Activities',
      ceremonies: 'Ceremonies',
      sports: 'Sports',
      arts: 'Arts',
    },
    items: [
      'Main Building', 'Morning Assembly', 'Science Class', 'Sports Day', 'Meditation Hall', 'Art Exhibition',
      'Library', 'Annual Day', 'Mathematics Class', 'Prayer Ceremony', 'Computer Lab', 'Community Service',
      'Playground', 'Cultural Program', 'Yoga Session', 'Graduation', 'Dining Hall', 'Art Workshop',
      'Basketball Game', 'Monastery Visit', 'Music Class', 'Science Lab', 'Garden Area', 'Festival Celebration'
    ],
  },
  ne: {
    hero: {
      eyebrow: 'ग्यालरी',
      title1: 'हाम्रो समुदायका',
      title2: 'क्षणहरू।',
      body: 'यी दैनिक यात्राका झलकहरू मार्फत हाम्रो क्याम्पस, कार्यक्रमहरू र थार्लम मञ्जुश्री सामुदायिक विद्यालयको जीवन्त जीवनको अन्वेषण गर्नुहोस्।',
      imageLabel: 'विद्यालय परिसर',
    },
    categories: {
      all: 'सबै',
      campus: 'क्याम्पस',
      events: 'कार्यक्रमहरू',
      classrooms: 'कक्षाकोठाहरू',
      activities: 'गतिविधिहरू',
      ceremonies: 'समारोहहरू',
      sports: 'खेलकुद',
      arts: 'कला',
    },
    items: [
      'मुख्य भवन', 'बिहानको सभा', 'विज्ञान कक्षा', 'खेलकुद दिवस', 'ध्यान कक्ष', 'कला प्रदर्शनी',
      'पुस्तकालय', 'वार्षिक दिवस', 'गणित कक्षा', 'प्रार्थना समारोह', 'कम्प्युटर ल्याब', 'सामुदायिक सेवा',
      'खेल मैदान', 'सांस्कृतिक कार्यक्रम', 'योग सत्र', 'स्नातक', 'भोजन कक्ष', 'कला कार्यशाला',
      'बास्केटबल खेल', 'गुम्बा भ्रमण', 'संगीत कक्षा', 'विज्ञान प्रयोगशाला', 'बगैंचा क्षेत्र', 'चाडपर्व उत्सव'
    ],
  },
  bo: {
    hero: {
      eyebrow: 'པར་མཛོད།',
      title1: 'ང་ཚོའི་སྤྱི་ཚོགས་ཀྱི་',
      title2: 'དུས་ཚོད་ཀྱི་འཛིན་མ།',
      body: 'ང་ཚོའི་སློབ་གྲྭའི་ཁོར་ཡུག་དང་། ལས་རིམ་ཁག ཐར་ལམ་མཉཛུཤྲཱི་སྤྱི་ཚོགས་སློབ་གྲྭའི་འཚོ་བའི་ཉིན་རེའི་འགྲུལ་བཞུད་ཀྱི་པར་རིས་བརྒྱུད་ནས་ཤེས་པར་བྱ།',
      imageLabel: 'སློབ་གྲྭའི་ཁོར་ཡུག',
    },
    categories: {
      all: 'ཚང་མ།',
      campus: 'ཁོར་ཡུག',
      events: 'ལས་རིམ།',
      classrooms: 'སློབ་ཁང་།',
      activities: 'བྱ་བ།',
      ceremonies: 'མཛད་སྒོ།',
      sports: 'རྩེད་མོ།',
      arts: 'སྒྱུ་རྩལ།',
    },
    items: [
      'མུ་ཁྱུད་ཁང་།', 'ཞོགས་པའི་འདུ་འཛོམས།', 'ཚན་རིག་སློབ་ཁང་།', 'རྩེད་མོའི་ཉིན་མོ།', 'སྒོམ་སྒྲུབ་ཁང་།', 'སྒྱུ་རྩལ་འགྲེམས་སྟོན།',
      'དཔེ་མཛོད་ཁང་།', 'ལོ་འཁོར་མཛད་སྒོ།', 'ཨང་རྩིས་སློབ་ཁང་།', 'གསོལ་བ་འདེབས་མཛད་སྒོ།', 'གློག་ཀླད་ཁང་།', 'སྤྱི་ཚོགས་ཞབས་ཞུ།',
      'རྩེད་ཐང་།', 'རིག་གནས་ལས་རིམ།', 'ཡོ་གའི་སྦྱོང་བརྡར།', 'མཐར་ཕྱིན་མཛད་སྒོ།', 'ཟས་ཁང་།', 'སྒྱུ་རྩལ་བཟོ་ཁང་།',
      'བཱསི་ཀེཊ་བཱོལ་རྩེད་མོ།', 'དགོན་པའི་བསྐྱོད་ཞུ།', 'རོལ་མོ་སློབ་ཁང་།', 'ཚན་རིག་བརྟག་དཔྱད་ཁང་།', 'ལྡུམ་རའི་ས་ཁུལ།', 'དུས་ཆེན་གྱི་དགའ་སྟོན།'
    ],
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): GalleryOverride {
  const result: GalleryOverride = {};

  if (isRecord(value.hero)) {
    const hero: GalleryHeroOverride = {};
    (['eyebrow', 'title1', 'title2', 'body', 'imageLabel'] as const).forEach((field) => {
      const text = asString((value.hero as Record<string, unknown>)[field]);
      if (text !== undefined) hero[field] = text;
    });
    result.hero = hero;
  }

  if (isRecord(value.categories)) {
    const cats: Partial<Record<CategoryKey, string>> = {};
    CATEGORY_KEYS.forEach((key) => {
      const text = asString((value.categories as Record<string, unknown>)[key]);
      if (text !== undefined) cats[key] = text;
    });
    result.categories = cats;
  }

  if (Array.isArray(value.items)) {
    result.items = value.items.map(asString);
  }

  return result;
}

export function getGalleryOverrides(): GalleryOverrides {
  const stored = readSiteContent().gallery;
  if (!isRecord(stored)) return {};

  const overrides: GalleryOverrides = {};
  GALLERY_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getGalleryText(lang: ContentLang): GalleryText {
  const defaults = galleryDefaults[lang];
  const override = getGalleryOverrides()[lang];
  if (!override) return defaults;

  const heroOverride = override.hero ?? {};
  const catsOverride = override.categories ?? {};

  return {
    hero: {
      eyebrow: heroOverride.eyebrow ?? defaults.hero.eyebrow,
      title1: heroOverride.title1 ?? defaults.hero.title1,
      title2: heroOverride.title2 ?? defaults.hero.title2,
      body: heroOverride.body ?? defaults.hero.body,
      imageLabel: heroOverride.imageLabel ?? defaults.hero.imageLabel,
    },
    categories: CATEGORY_KEYS.reduce((acc, key) => {
      acc[key] = catsOverride[key] ?? defaults.categories[key];
      return acc;
    }, {} as Record<CategoryKey, string>),
    items: Array.from({ length: GALLERY_ITEM_COUNT }, (_, i) => {
      return override.items?.[i] ?? defaults.items[i];
    }),
  };
}

export function hasGalleryOverride(lang: ContentLang): boolean {
  return Object.keys(getGalleryOverrides()[lang] ?? {}).length > 0;
}

export function saveGalleryText(lang: ContentLang, text: GalleryText): boolean {
  const overrides = getGalleryOverrides();
  overrides[lang] = {
    hero: text.hero,
    categories: text.categories,
    items: [...text.items],
  };
  return writeSiteContent({ ...readSiteContent(), gallery: overrides });
}

export function resetGalleryText(lang: ContentLang): boolean {
  const overrides = getGalleryOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.gallery;
  else siteContent.gallery = overrides;
  return writeSiteContent(siteContent);
}

// ─────────────────────────────────────────────────────────────────────────────
// Gallery Images
// ─────────────────────────────────────────────────────────────────────────────
const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/;

export function getGalleryImages(): (string | null)[] {
  const stored = readSiteContent().galleryImages;
  return Array.from({ length: GALLERY_ITEM_COUNT }, (_, index) => {
    const value = isRecord(stored) ? stored[String(index)] : null;
    return typeof value === 'string' && IMAGE_DATA_URL.test(value) ? value : null;
  });
}

export function saveGalleryImage(index: number, dataUrl: string): boolean {
  if (!IMAGE_DATA_URL.test(dataUrl)) return false;
  const stored = readSiteContent().galleryImages;
  const next: Record<string, unknown> = isRecord(stored) ? { ...stored } : {};
  next[String(index)] = dataUrl;
  return writeSiteContent({ ...readSiteContent(), galleryImages: next });
}

export function resetGalleryImage(index: number): boolean {
  const siteContent = readSiteContent();
  const stored = siteContent.galleryImages;
  if (isRecord(stored)) {
    const next: Record<string, unknown> = { ...stored };
    delete next[String(index)];
    if (Object.keys(next).length === 0) delete siteContent.galleryImages;
    else siteContent.galleryImages = next;
  }
  return writeSiteContent(siteContent);
}