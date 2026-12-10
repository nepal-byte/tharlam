import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export const STUDENTS_DISTRICTS_LANGUAGES = HOME_INTRO_LANGUAGES;

// We store the image counts statically based on your frontend code
export const DISTRICT_IMAGE_COUNTS = [3, 3, 4, 4, 4, 3, 4, 2, 2, 4, 2, 2, 2, 3, 3, 1, 2, 2, 3, 3, 2, 3, 3, 2, 2];

export interface DistrictItem {
  name: string;
  content: string;
}

export interface StudentsDistrictsText {
  title: string;
  items: DistrictItem[];
}

export interface DistrictItemOverride {
  name?: string;
  content?: string;
}

export interface StudentsDistrictsOverride {
  title?: string;
  items?: DistrictItemOverride[];
}

export type StudentsDistrictsOverrides = Partial<Record<ContentLang, StudentsDistrictsOverride>>;

export const studentsDistrictsDefaults: Record<ContentLang, StudentsDistrictsText> = {
  en: {
    title: 'Stories of the Villages of Our Young Monks',
    items: Array.from({ length: 25 }, (_, i) => ({
      name: `District ${i + 1} Name`,
      content: `This is the story of District ${i + 1}. Here we talk about the villages, the students' backgrounds, and the unique culture they bring to the monastery.\n\nThis is a second paragraph for District ${i + 1} to show how the text splits nicely.`
    })),
  },
  ne: {
    title: 'हाम्रा युवा भिक्षुहरूका गाउँहरूको कथा',
    items: Array.from({ length: 25 }, (_, i) => ({
      name: `जिल्ला ${i + 1} को नाम`,
      content: `यो जिल्ला ${i + 1} को कथा हो। यहाँ हामी गाउँहरू, विद्यार्थीहरूको पृष्ठभूमि र उनीहरूले गुम्बामा ल्याउने अद्वितीय संस्कृतिको बारेमा कुरा गर्छौं।\n\nयो जिल्ला ${i + 1} को लागि दोस्रो अनुच्छेद हो।`
    })),
  },
  bo: {
    title: 'ང་ཚོའི་གཞོན་ནུའི་དགོན་པའི་སློབ་མ་ཚོའི་གྲོང་ཚོའི་སྒྲུང་།',
    items: Array.from({ length: 25 }, (_, i) => ({
      name: `རྫོང་ཁག ${i + 1} གི་མིང་།`,
      content: `འདི་ནི་རྫོང་ཁག ${i + 1} གི་སྒྲུང་ཡིན། འདིར་ང་ཚོས་གྲོང་ཚོ་དང་། སློབ་མ་ཚོའི་རྒྱབ་ལྗོངས། དགོན་པར་ཁྱེར་ཡོང་བའི་རིག་གནས་ཁྱད་པར་བ་བཅས་ཀྱི་སྐོར་ལ་བཤད་པ་ཡིན།\n\nའདི་ནི་རྫོང་ཁག ${i + 1} གི་ཚིག་སྡེ་གཉིས་པ་ཡིན།`
    })),
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

function pickOverride(value: Record<string, unknown>): StudentsDistrictsOverride {
  const result: StudentsDistrictsOverride = {};

  const title = asString(value.title);
  if (title !== undefined) result.title = title;

  if (Array.isArray(value.items)) {
    result.items = value.items.map((entry) => {
      const item = isRecord(entry) ? entry : {};
      const district: DistrictItemOverride = {};
      (['name', 'content'] as const).forEach((field) => {
        const text = asString(item[field]);
        if (text !== undefined) district[field] = text;
      });
      return district;
    });
  }

  return result;
}

export function getStudentsDistrictsOverrides(): StudentsDistrictsOverrides {
  const stored = readSiteContent().studentsDistricts;
  if (!isRecord(stored)) return {};

  const overrides: StudentsDistrictsOverrides = {};
  STUDENTS_DISTRICTS_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickOverride(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getStudentsDistrictsText(lang: ContentLang): StudentsDistrictsText {
  const defaults = studentsDistrictsDefaults[lang];
  const override = getStudentsDistrictsOverrides()[lang];
  if (!override) return defaults;

  return {
    title: override.title ?? defaults.title,
    items: Array.from({ length: 25 }, (_, index) => {
      const saved = override.items?.[index];
      const fallback = defaults.items[index];
      return {
        name: saved?.name ?? fallback.name,
        content: saved?.content ?? fallback.content,
      };
    }),
  };
}

export function hasStudentsDistrictsOverride(lang: ContentLang): boolean {
  return Object.keys(getStudentsDistrictsOverrides()[lang] ?? {}).length > 0;
}

export function saveStudentsDistrictsText(lang: ContentLang, text: StudentsDistrictsText): boolean {
  const overrides = getStudentsDistrictsOverrides();
  overrides[lang] = {
    title: text.title,
    items: text.items.map((item) => ({ ...item })),
  };
  return writeSiteContent({ ...readSiteContent(), studentsDistricts: overrides });
}

export function resetStudentsDistrictsText(lang: ContentLang): boolean {
  const overrides = getStudentsDistrictsOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.studentsDistricts;
  else siteContent.studentsDistricts = overrides;
  return writeSiteContent(siteContent);
}

// ─────────────────────────────────────────────────────────────────────────────
// District Images (Shared across languages)
// ─────────────────────────────────────────────────────────────────────────────
const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/;

export function getStudentsDistrictImages(districtIndex: number): (string | null)[] {
  const stored = readSiteContent().studentsDistrictImages;
  const count = DISTRICT_IMAGE_COUNTS[districtIndex] || 0;
  
  return Array.from({ length: count }, (_, i) => {
    const key = `${districtIndex}-${i}`;
    const value = isRecord(stored) ? stored[key] : null;
    return typeof value === 'string' && IMAGE_DATA_URL.test(value) ? value : null;
  });
}

export function saveStudentsDistrictImage(districtIndex: number, imageIndex: number, dataUrl: string): boolean {
  if (!IMAGE_DATA_URL.test(dataUrl)) return false;
  const stored = readSiteContent().studentsDistrictImages;
  const next: Record<string, unknown> = isRecord(stored) ? { ...stored } : {};
  next[`${districtIndex}-${imageIndex}`] = dataUrl;
  return writeSiteContent({ ...readSiteContent(), studentsDistrictImages: next });
}

export function resetStudentsDistrictImage(districtIndex: number, imageIndex: number): boolean {
  const siteContent = readSiteContent();
  const stored = siteContent.studentsDistrictImages;
  if (isRecord(stored)) {
    const next: Record<string, unknown> = { ...stored };
    delete next[`${districtIndex}-${imageIndex}`];
    if (Object.keys(next).length === 0) delete siteContent.studentsDistrictImages;
    else siteContent.studentsDistrictImages = next;
  }
  return writeSiteContent(siteContent);
}