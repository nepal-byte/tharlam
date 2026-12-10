import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getProgramsGradeLevelsText,
} from '../../../shared/programsGradeLevels';

export function useProgramsGradeLevelsText(lang) {
  const [text, setText] = useState(() => getProgramsGradeLevelsText(lang));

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