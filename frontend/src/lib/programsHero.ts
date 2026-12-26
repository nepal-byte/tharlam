// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { programsHeroDefaults, type ContentLang } from '../../../shared/programsHero';

export function useProgramsHeroText(lang: ContentLang) {
  return useSingletonText('programs_hero', lang, programsHeroDefaults);
}

export function useProgramsHeroImage(): string | null {
  return useSingletonImage('programs_hero', 'programsHeroImage');
}
