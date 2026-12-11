// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { programsAcademicsDefaults } from '../../../shared/programsAcademics';

export function useProgramsAcademicsText(lang) {
  return useSingletonText('programs_academics', lang, programsAcademicsDefaults);
}

export function useProgramsAcademicsImage() {
  return useSingletonImage('programs_academics', 'programsAcademicsImage');
}
