// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { programsGradeLevelsDefaults } from '../../../shared/programsGradeLevels';

export function useProgramsGradeLevelsText(lang) {
  return useSingletonText('programs_grade_levels', lang, programsGradeLevelsDefaults);
}
