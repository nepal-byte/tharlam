import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAdmissionFormText,
} from '../../../shared/admissionForm';

export function useAdmissionFormText(lang) {
  const [text, setText] = useState(() => getAdmissionFormText(lang));

  const refresh = useCallback(() => setText(getAdmissionFormText(lang)), [lang]);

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