// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { homeIntroDefaults, type ContentLang, type HomeIntroText } from '../../../shared/homeIntro';
import { useSingletonImage, useSingletonText } from './contentDb';
export type { ContentLang, HomeIntroText } from '../../../shared/homeIntro';

export function useHomeIntroText(lang: ContentLang): HomeIntroText {
  return useSingletonText('home_intro', lang, homeIntroDefaults);
}
export function useHomeIntroImage(): string | null {
  return useSingletonImage('home_intro', 'homeIntroImage');
}
