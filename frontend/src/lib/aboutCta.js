// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { aboutCtaDefaults } from '../../../shared/aboutCta';

export function useAboutCtaText(lang) {
  return useSingletonText('about_cta', lang, aboutCtaDefaults);
}
