import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAboutRootsText,
} from '../../../shared/aboutRoots';

/** Re-reads admin edits when they change in this tab or another tab. */
export function useAboutRootsText(lang) {
  const [text, setText] = useState(() => getAboutRootsText(lang));

  const refresh = useCallback(() => setText(getAboutRootsText(lang)), [lang]);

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