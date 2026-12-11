// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { donateBankDefaults } from '../../../shared/donateBank';

export function useDonateBankText(lang) {
  return useSingletonText('donate_bank', lang, donateBankDefaults);
}
