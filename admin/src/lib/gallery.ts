import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getGalleryText,
  getGalleryImages,
  type ContentLang,
  type GalleryText,
} from '../../../shared/gallery';

export {
  GALLERY_LANGUAGES,
  GALLERY_ITEM_COUNT,
  CATEGORY_KEYS,
  GALLERY_ITEMS_CONFIG,
  hasGalleryOverride,
  resetGalleryText,
  saveGalleryText,
  saveGalleryImage,
  resetGalleryImage,
  type ContentLang,
  type GalleryText,
  type CategoryKey,
} from '../../../shared/gallery';

export function useGalleryText(lang: ContentLang): GalleryText {
  const [text, setText] = useState<GalleryText>(() => getGalleryText(lang));

  const refresh = useCallback(() => setText(getGalleryText(lang)), [lang]);

  useEffect(() => {
    refresh();
    window.addEventListener(CONTENT_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CONTENT_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return text;
}

export function useGalleryImages(): (string | null)[] {
  const [images, setImages] = useState<(string | null)[]>(() => getGalleryImages());

  const refresh = useCallback(() => setImages(getGalleryImages()), []);

  useEffect(() => {
    refresh();
    window.addEventListener(CONTENT_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CONTENT_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return images;
}