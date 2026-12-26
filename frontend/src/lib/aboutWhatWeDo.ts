// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { aboutWhatWeDoDefaults, type ContentLang } from '../../../shared/aboutWhatWeDo';

export function useAboutWhatWeDoText(lang: ContentLang) {
  return useSingletonText('about_what_we_do', lang, aboutWhatWeDoDefaults);
}
