// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImages, useSingletonText } from './contentDb';
import { homeLeadershipDefaults, type ContentLang } from '../../../shared/homeLeadership';

export function useHomeLeadershipText(lang: ContentLang) {
  return useSingletonText('home_leadership', lang, homeLeadershipDefaults);
}

export function useHomeLeadershipImages(): (string | null)[] {
  return useSingletonImages('home_leadership', 'homeLeadershipImages');
}
