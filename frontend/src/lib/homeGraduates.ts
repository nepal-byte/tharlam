// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { homeGraduatesDefaults, type ContentLang, type HomeGraduatesText } from '../../../shared/homeGraduates';
import { useSingletonText } from './contentDb';

export function useHomeGraduatesText(lang: ContentLang): HomeGraduatesText {
  return useSingletonText('home_graduates', lang, homeGraduatesDefaults);
}
