// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { donateBankDefaults, type ContentLang } from '../../../shared/donateBank';

export function useDonateBankText(lang: ContentLang) {
  return useSingletonText('donate_bank', lang, donateBankDefaults);
}
