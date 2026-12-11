// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { contactHeroDefaults } from '../../../shared/contactHero';

export function useContactHeroText(lang) {
  return useSingletonText('contact_hero', lang, contactHeroDefaults);
}
