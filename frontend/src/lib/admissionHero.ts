// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImage, useSingletonText } from './contentDb';
import { admissionHeroDefaults, type ContentLang } from '../../../shared/admissionHero';

export function useAdmissionHeroText(lang: ContentLang) {
  return useSingletonText('admission_hero', lang, admissionHeroDefaults);
}

export function useAdmissionHeroImage(): string | null {
  return useSingletonImage('admission_hero', 'admissionHeroImage');
}
