// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { donateHeroDefaults } from '../../../shared/donateHero';

export function useDonateHeroText(lang) {
  return useSingletonText('donate_hero', lang, donateHeroDefaults);
}

export function useDonateHeroImage() {
  return useSingletonImage('donate_hero', 'donateHeroImage');
}
