// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { programsAcademicsDefaults, type ContentLang } from '../../../shared/programsAcademics';

export function useProgramsAcademicsText(lang: ContentLang) {
  return useSingletonText('programs_academics', lang, programsAcademicsDefaults);
}

export function useProgramsAcademicsImage(): string | null {
  return useSingletonImage('programs_academics', 'programsAcademicsImage');
}
