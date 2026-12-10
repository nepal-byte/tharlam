import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeHeroText,
} from '../../../shared/homeHeroText';

/** Re-reads admin edits when they change in this tab or another tab. */
export function useHomeHeroText(lang) {
  const [text, setText] = useState(() => getHomeHeroText(lang));

  const refresh = useCallback(() => setText(getHomeHeroText(lang)), [lang]);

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