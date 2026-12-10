import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAboutWhoWeAreText,
  getAboutWhoWeAreImage,
} from '../../../shared/aboutWhoWeAre';

/** Re-reads admin edits when they change in this tab or another tab. */
export function useAboutWhoWeAreText(lang) {
  const [text, setText] = useState(() => getAboutWhoWeAreText(lang));

  const refresh = useCallback(() => setText(getAboutWhoWeAreText(lang)), [lang]);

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

/** Keeps the photo in sync with admin uploads. */
export function useAboutWhoWeAreImage() {
  const [image, setImage] = useState(() => getAboutWhoWeAreImage());

  const refresh = useCallback(() => setImage(getAboutWhoWeAreImage()), []);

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