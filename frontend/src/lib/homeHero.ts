// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { homeHeroDefaults, type ContentLang } from '../../../shared/homeHero';

export function useHomeHeroText(lang: ContentLang) {
  return useSingletonText('home_hero', lang, homeHeroDefaults);
}

export function useHomeHeroImage(): string | null {
  return useSingletonImage('home_hero', 'homeHeroImage');
}
