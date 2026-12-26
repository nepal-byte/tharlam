// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { homeHeroTextDefaults, type ContentLang } from '../../../shared/homeHeroText';

export function useHomeHeroText(lang: ContentLang) {
  return useSingletonText('home_hero_text', lang, homeHeroTextDefaults);
}
