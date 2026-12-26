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
