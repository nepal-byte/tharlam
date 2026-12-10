import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeGraduatesText,
  type ContentLang,
  type HomeGraduatesText,
} from '../../../shared/homeGraduates';

/** Re-reads admin edits when they change in this tab or another tab. */
export function useHomeGraduatesText(lang: ContentLang): HomeGraduatesText {
  const [text, setText] = useState<HomeGraduatesText>(() => getHomeGraduatesText(lang));

  const refresh = useCallback(() => setText(getHomeGraduatesText(lang)), [lang]);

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