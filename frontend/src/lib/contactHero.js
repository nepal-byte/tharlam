import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getContactHeroText,
} from '../../../shared/contactHero';

export function useContactHeroText(lang) {
  const [text, setText] = useState(() => getContactHeroText(lang));

  const refresh = useCallback(() => setText(getContactHeroText(lang)), [lang]);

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