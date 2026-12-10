import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getDonateHeroText,
  getDonateHeroImage,
} from '../../../shared/donateHero';

export function useDonateHeroText(lang) {
  const [text, setText] = useState(() => getDonateHeroText(lang));

  const refresh = useCallback(() => setText(getDonateHeroText(lang)), [lang]);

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

export function useDonateHeroImage() {
  const [image, setImage] = useState(() => getDonateHeroImage());

  const refresh = useCallback(() => setImage(getDonateHeroImage()), []);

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