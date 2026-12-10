import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAdmissionHeroText,
  getAdmissionHeroImage,
} from '../../../shared/admissionHero';

export function useAdmissionHeroText(lang) {
  const [text, setText] = useState(() => getAdmissionHeroText(lang));

  const refresh = useCallback(() => setText(getAdmissionHeroText(lang)), [lang]);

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

export function useAdmissionHeroImage() {
  const [image, setImage] = useState(() => getAdmissionHeroImage());

  const refresh = useCallback(() => setImage(getAdmissionHeroImage()), []);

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