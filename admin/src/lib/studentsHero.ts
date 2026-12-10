import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getStudentsHeroText,
  getStudentsHeroImage,
  type ContentLang,
  type StudentsHeroText,
} from '../../../shared/studentsHero';

export {
  STUDENTS_HERO_LANGUAGES,
  hasStudentsHeroOverride,
  resetStudentsHeroText,
  saveStudentsHeroText,
  resetStudentsHeroImage,
  saveStudentsHeroImage,
  type ContentLang,
  type StudentsHeroText,
} from '../../../shared/studentsHero';

export function useStudentsHeroText(lang: ContentLang): StudentsHeroText {
  const [text, setText] = useState<StudentsHeroText>(() => getStudentsHeroText(lang));

  const refresh = useCallback(() => setText(getStudentsHeroText(lang)), [lang]);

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

export function useStudentsHeroImage(): string | null {
  const [image, setImage] = useState<string | null>(() => getStudentsHeroImage());

  const refresh = useCallback(() => setImage(getStudentsHeroImage()), []);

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