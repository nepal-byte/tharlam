// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { aboutGuidanceDefaults, type ContentLang } from '../../../shared/aboutGuidance';

export function useAboutGuidanceText(lang: ContentLang) {
  return useSingletonText('about_guidance', lang, aboutGuidanceDefaults);
}
