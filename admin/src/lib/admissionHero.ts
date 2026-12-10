import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAdmissionHeroText,
  getAdmissionHeroImage,
  type ContentLang,
  type AdmissionHeroText,
} from '../../../shared/admissionHero';

export {
  ADMISSION_HERO_LANGUAGES,
  hasAdmissionHeroOverride,
  resetAdmissionHeroText,
  saveAdmissionHeroText,
  resetAdmissionHeroImage,
  saveAdmissionHeroImage,
  type ContentLang,
  type AdmissionHeroText,
} from '../../../shared/admissionHero';

export function useAdmissionHeroText(lang: ContentLang): AdmissionHeroText {
  const [text, setText] = useState<AdmissionHeroText>(() => getAdmissionHeroText(lang));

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

export function useAdmissionHeroImage(): string | null {
  const [image, setImage] = useState<string | null>(() => getAdmissionHeroImage());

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