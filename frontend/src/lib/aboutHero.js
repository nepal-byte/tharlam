import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAboutHeroText,
  getAboutHeroImage,
} from '../../../shared/aboutHero';

export function useAboutHeroText(lang) {
  const [text, setText] = useState(() => getAboutHeroText(lang));

  const refresh = useCallback(() => setText(getAboutHeroText(lang)), [lang]);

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

export function useAboutHeroImage() {
  const [image, setImage] = useState(() => getAboutHeroImage());

  const refresh = useCallback(() => setImage(getAboutHeroImage()), []);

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