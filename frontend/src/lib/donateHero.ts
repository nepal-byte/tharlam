// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { donateHeroDefaults, type ContentLang } from '../../../shared/donateHero';

export function useDonateHeroText(lang: ContentLang) {
  return useSingletonText('donate_hero', lang, donateHeroDefaults);
}

export function useDonateHeroImage(): string | null {
  return useSingletonImage('donate_hero', 'donateHeroImage');
}
