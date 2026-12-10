import { readSiteContent, writeSiteContent, CONTENT_UPDATED_EVENT } from './contentStore';
import { HOME_INTRO_LANGUAGES, type ContentLang } from './homeIntro';

// The default text comes straight from the frontend translation files, so it is
// written in one place only. If your files live somewhere else, change these 3 paths.
// @ts-ignore -- frontend translations are plain JavaScript
// @ts-ignore -- frontend translations are plain JavaScript
import en from '../frontend/src/translations/en';
// @ts-ignore
import ne from '../frontend/src/translations/ne';
// @ts-ignore
import bo from '../frontend/src/translations/bo';

export { CONTENT_UPDATED_EVENT };
export type { ContentLang };

export type HomeGraduatesField =
  | 'eyebrow'
  | 'title1'
  | 'title2'
  | 'intro'
  | 'stat1Value'
  | 'stat1Label'
  | 'stat2Value'
  | 'stat2Label'
  | 'quote'
  | 'quoteAttribution';

export type HomeGraduatesText = Record<HomeGraduatesField, string>;
export type HomeGraduatesOverrides = Partial<Record<ContentLang, Partial<HomeGraduatesText>>>;

export const HOME_GRADUATES_LANGUAGES = HOME_INTRO_LANGUAGES;

// Reads home.graduates from one translation file and flattens it into the
// 10 fields the admin edits. A missing key becomes an empty string.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function fromTranslations(source: any): HomeGraduatesText {
  const g = source?.home?.graduates ?? {};
  return {
    eyebrow: String(g.eyebrow ?? ''),
    title1: String(g.title1 ?? ''),
    title2: String(g.title2 ?? ''),
    intro: String(g.intro ?? ''),
    stat1Value: String(g.stats?.total?.value ?? ''),
    stat1Label: String(g.stats?.total?.label ?? ''),
    stat2Value: String(g.stats?.senior?.value ?? ''),
    stat2Label: String(g.stats?.senior?.label ?? ''),
    quote: String(g.quote ?? ''),
    quoteAttribution: String(g.quoteAttribution ?? ''),
  };
}

export const homeGraduatesDefaults: Record<ContentLang, HomeGraduatesText> = {
  en: fromTranslations(en),
  ne: fromTranslations(ne),
  bo: fromTranslations(bo),
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

function pickText(value: Record<string, unknown>): Partial<HomeGraduatesText> {
  const result: Partial<HomeGraduatesText> = {};
  (Object.keys(homeGraduatesDefaults.en) as HomeGraduatesField[]).forEach((field) => {
    if (typeof value[field] === 'string') result[field] = value[field] as string;
  });
  return result;
}

export function getHomeGraduatesOverrides(): HomeGraduatesOverrides {
  const stored = readSiteContent().homeGraduates;
  if (!isRecord(stored)) return {};

  const overrides: HomeGraduatesOverrides = {};
  HOME_GRADUATES_LANGUAGES.forEach(({ id }) => {
    if (isRecord(stored[id])) overrides[id] = pickText(stored[id] as Record<string, unknown>);
  });
  return overrides;
}

export function getHomeGraduatesText(lang: ContentLang): HomeGraduatesText {
  return { ...homeGraduatesDefaults[lang], ...(getHomeGraduatesOverrides()[lang] ?? {}) };
}

export function hasHomeGraduatesOverride(lang: ContentLang): boolean {
  return Object.keys(getHomeGraduatesOverrides()[lang] ?? {}).length > 0;
}

export function saveHomeGraduatesText(lang: ContentLang, text: HomeGraduatesText): boolean {
  const overrides = getHomeGraduatesOverrides();
  overrides[lang] = { ...text };
  return writeSiteContent({ ...readSiteContent(), homeGraduates: overrides });
}

export function resetHomeGraduatesText(lang: ContentLang): boolean {
  const overrides = getHomeGraduatesOverrides();
  delete overrides[lang];
  const siteContent = readSiteContent();
  if (Object.keys(overrides).length === 0) delete siteContent.homeGraduates;
  else siteContent.homeGraduates = overrides;
  return writeSiteContent(siteContent);
}