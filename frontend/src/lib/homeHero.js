import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeHeroImage,
  getHomeHeroText,
} from '../../../shared/homeHero';

/** Re-reads admin edits when they change in this tab or another tab. */
export function useHomeHeroText(lang) {
  const [text, setText] = useState(() => getHomeHeroText(lang));

  const refresh = useCallback(() => setText(getHomeHeroText(lang)), [lang]);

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

/** Keeps the hero photo in sync with admin uploads and removals. */
export function useHomeHeroImage() {
  const [image, setImage] = useState(() => getHomeHeroImage());

  const refresh = useCallback(() => setImage(getHomeHeroImage()), []);

  useEffect(() => {
    refresh();
    window.addEventListener(CONTENT_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CONTENT_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return image;
}