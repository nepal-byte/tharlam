// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImages, useSingletonText } from './contentDb';
import { homeLeadershipDefaults } from '../../../shared/homeLeadership';

export function useHomeLeadershipText(lang) {
  return useSingletonText('home_leadership', lang, homeLeadershipDefaults);
}

export function useHomeLeadershipImages() {
  return useSingletonImages('home_leadership', 'homeLeadershipImages');
}
