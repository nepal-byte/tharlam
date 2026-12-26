// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { aboutHeroDefaults, type ContentLang } from '../../../shared/aboutHero';

export function useAboutHeroText(lang: ContentLang) {
  return useSingletonText('about_hero', lang, aboutHeroDefaults);
}

export function useAboutHeroImage(): string | null {
  return useSingletonImage('about_hero', 'aboutHeroImage');
}
