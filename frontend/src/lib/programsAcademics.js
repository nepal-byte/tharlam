import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getProgramsAcademicsText,
  getProgramsAcademicsImage,
} from '../../../shared/programsAcademics';

export function useProgramsAcademicsText(lang) {
  const [text, setText] = useState(() => getProgramsAcademicsText(lang));

  const refresh = useCallback(() => setText(getProgramsAcademicsText(lang)), [lang]);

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

export function useProgramsAcademicsImage() {
  const [image, setImage] = useState(() => getProgramsAcademicsImage());

  const refresh = useCallback(() => setImage(getProgramsAcademicsImage()), []);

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