// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { studentsHeroDefaults, type ContentLang } from '../../../shared/studentsHero';

export function useStudentsHeroText(lang: ContentLang) {
  return useSingletonText('students_hero', lang, studentsHeroDefaults);
}

export function useStudentsHeroImage(): string | null {
  return useSingletonImage('students_hero', 'studentsHeroImage');
}
