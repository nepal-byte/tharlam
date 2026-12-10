import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getProgramsHeroText,
  getProgramsHeroImage,
} from '../../../shared/programsHero';

export function useProgramsHeroText(lang) {
  const [text, setText] = useState(() => getProgramsHeroText(lang));

  const refresh = useCallback(() => setText(getProgramsHeroText(lang)), [lang]);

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

export function useProgramsHeroImage() {
  const [image, setImage] = useState(() => getProgramsHeroImage());

  const refresh = useCallback(() => setImage(getProgramsHeroImage()), []);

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