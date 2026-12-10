import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getGalleryText,
  getGalleryImages,
} from '../../../shared/gallery';

export function useGalleryText(lang) {
  const [text, setText] = useState(() => getGalleryText(lang));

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

export function useGalleryImages() {
  const [images, setImages] = useState(() => getGalleryImages());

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