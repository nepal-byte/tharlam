// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { programsHeroDefaults } from '../../../shared/programsHero';

export function useProgramsHeroText(lang) {
  return useSingletonText('programs_hero', lang, programsHeroDefaults);
}

export function useProgramsHeroImage() {
  return useSingletonImage('programs_hero', 'programsHeroImage');
}
