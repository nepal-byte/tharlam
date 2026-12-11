// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { studentsHeroDefaults } from '../../../shared/studentsHero';

export function useStudentsHeroText(lang) {
  return useSingletonText('students_hero', lang, studentsHeroDefaults);
}

export function useStudentsHeroImage() {
  return useSingletonImage('students_hero', 'studentsHeroImage');
}
