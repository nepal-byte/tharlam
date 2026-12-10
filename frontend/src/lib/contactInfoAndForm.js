import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getContactInfoText,
} from '../../../shared/contactInfoForm';

export function useContactInfoText(lang) {
  const [text, setText] = useState(() => getContactInfoText(lang));

  const refresh = useCallback(() => setText(getContactInfoText(lang)), [lang]);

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