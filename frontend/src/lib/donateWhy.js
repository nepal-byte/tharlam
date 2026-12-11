// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { donateWhyDefaults } from '../../../shared/donateWhy';

export function useDonateWhyText(lang) {
  return useSingletonText('donate_why', lang, donateWhyDefaults);
}
