import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getDonateCtaText,
} from '../../../shared/donateCta';

export function useDonateCtaText(lang) {
  const [text, setText] = useState(() => getDonateCtaText(lang));

  const refresh = useCallback(() => setText(getDonateCtaText(lang)), [lang]);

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