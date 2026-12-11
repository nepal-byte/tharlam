// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { homeHeroTextDefaults } from '../../../shared/homeHeroText';

export function useHomeHeroText(lang) {
  return useSingletonText('home_hero_text', lang, homeHeroTextDefaults);
}
