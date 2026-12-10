import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getProgramsHeroText,
  getProgramsHeroImage,
  type ContentLang,
  type ProgramsHeroText,
} from '../../../shared/programsHero';

export {
  PROGRAMS_HERO_LANGUAGES,
  hasProgramsHeroOverride,
  resetProgramsHeroText,
  saveProgramsHeroText,
  resetProgramsHeroImage,
  saveProgramsHeroImage,
  type ContentLang,
  type ProgramsHeroText,
} from '../../../shared/programsHero';

export function useProgramsHeroText(lang: ContentLang): ProgramsHeroText {
  const [text, setText] = useState<ProgramsHeroText>(() => getProgramsHeroText(lang));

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

export function useProgramsHeroImage(): string | null {
  const [image, setImage] = useState<string | null>(() => getProgramsHeroImage());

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