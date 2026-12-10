import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getDonateWhyText,
} from '../../../shared/donateWhy';

export function useDonateWhyText(lang) {
  const [text, setText] = useState(() => getDonateWhyText(lang));

  const refresh = useCallback(() => setText(getDonateWhyText(lang)), [lang]);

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