import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getProgramsGradeLevelsText,
  type ContentLang,
  type ProgramsGradeLevelsText,
} from '../../../shared/programsGradeLevels';

export {
  PROGRAMS_GRADE_LEVELS_LANGUAGES,
  LEVEL_COUNT,
  BULLET_COUNTS,
  hasProgramsGradeLevelsOverride,
  resetProgramsGradeLevelsText,
  saveProgramsGradeLevelsText,
  type ContentLang,
  type ProgramsGradeLevelsText,
  type GradeLevel,
} from '../../../shared/programsGradeLevels';

export function useProgramsGradeLevelsText(lang: ContentLang): ProgramsGradeLevelsText {
  const [text, setText] = useState<ProgramsGradeLevelsText>(() => getProgramsGradeLevelsText(lang));

  const refresh = useCallback(() => setText(getProgramsGradeLevelsText(lang)), [lang]);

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