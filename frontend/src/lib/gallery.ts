// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImages, useSingletonText } from './contentDb';
import { galleryDefaults, type ContentLang } from '../../../shared/gallery';

export function useGalleryText(lang: ContentLang) {
  return useSingletonText('gallery', lang, galleryDefaults);
}

export function useGalleryImages(): (string | null)[] {
  return useSingletonImages('gallery', 'galleryImages');
}
