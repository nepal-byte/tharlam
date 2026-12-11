// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImages, useSingletonText } from './contentDb';
import { galleryDefaults } from '../../../shared/gallery';

export function useGalleryText(lang) {
  return useSingletonText('gallery', lang, galleryDefaults);
}

export function useGalleryImages() {
  return useSingletonImages('gallery', 'galleryImages');
}
