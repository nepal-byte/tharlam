// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { donateCtaDefaults, type ContentLang } from '../../../shared/donateCta';

export function useDonateCtaText(lang: ContentLang) {
  return useSingletonText('donate_cta', lang, donateCtaDefaults);
}
