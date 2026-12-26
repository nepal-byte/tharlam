// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { programsGradeLevelsDefaults, type ContentLang } from '../../../shared/programsGradeLevels';

export function useProgramsGradeLevelsText(lang: ContentLang) {
  return useSingletonText('programs_grade_levels', lang, programsGradeLevelsDefaults);
}
