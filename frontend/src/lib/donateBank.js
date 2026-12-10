import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getDonateBankText,
} from '../../../shared/donateBank';

export function useDonateBankText(lang) {
  const [text, setText] = useState(() => getDonateBankText(lang));

  const refresh = useCallback(() => setText(getDonateBankText(lang)), [lang]);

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