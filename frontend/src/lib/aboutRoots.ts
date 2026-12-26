// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { aboutRootsDefaults, type ContentLang } from '../../../shared/aboutRoots';

export function useAboutRootsText(lang: ContentLang) {
  return useSingletonText('about_roots', lang, aboutRootsDefaults);
}
