// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { aboutWhoWeAreDefaults, type ContentLang } from '../../../shared/aboutWhoWeAre';

export function useAboutWhoWeAreText(lang: ContentLang) {
  return useSingletonText('about_who_we_are', lang, aboutWhoWeAreDefaults);
}

export function useAboutWhoWeAreImage(): string | null {
  return useSingletonImage('about_who_we_are', 'aboutWhoWeAreImage');
}
