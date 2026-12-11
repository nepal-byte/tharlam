// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { contactInfoAndFormDefaults } from '../../../shared/contactInfoForm';

export function useContactInfoText(lang) {
  return useSingletonText('contact_info_form', lang, contactInfoAndFormDefaults);
}
