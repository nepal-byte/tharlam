import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAboutCtaText,
} from '../../../shared/aboutCta';

export function useAboutCtaText(lang) {
  const [text, setText] = useState(() => getAboutCtaText(lang));

  const refresh = useCallback(() => setText(getAboutCtaText(lang)), [lang]);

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