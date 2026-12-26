// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { homeCtaDefaults, type ContentLang } from '../../../shared/homeCta';

export function useHomeCtaText(lang: ContentLang) {
  return useSingletonText('home_cta', lang, homeCtaDefaults);
}
