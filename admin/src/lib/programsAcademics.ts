import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getProgramsAcademicsText,
  getProgramsAcademicsImage,
  type ContentLang,
  type ProgramsAcademicsText,
} from '../../../shared/programsAcademics';

export {
  PROGRAMS_ACADEMICS_LANGUAGES,
  SUBJECT_COUNT,
  hasProgramsAcademicsOverride,
  resetProgramsAcademicsText,
  saveProgramsAcademicsText,
  resetProgramsAcademicsImage,
  saveProgramsAcademicsImage,
  type ContentLang,
  type ProgramsAcademicsText,
} from '../../../shared/programsAcademics';

export function useProgramsAcademicsText(lang: ContentLang): ProgramsAcademicsText {
  const [text, setText] = useState<ProgramsAcademicsText>(() => getProgramsAcademicsText(lang));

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

export function useProgramsAcademicsImage(): string | null {
  const [image, setImage] = useState<string | null>(() => getProgramsAcademicsImage());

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