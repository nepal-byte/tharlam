import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAdmissionFormText,
  type ContentLang,
  type AdmissionFormText,
} from '../../../shared/admissionForm';

export {
  ADMISSION_FORM_LANGUAGES,
  FAQ_COUNT,
  GRADE_KEYS,
  hasAdmissionFormOverride,
  resetAdmissionFormText,
  saveAdmissionFormText,
  type ContentLang,
  type AdmissionFormText,
  type FaqItem,
} from '../../../shared/admissionForm';

export function useAdmissionFormText(lang: ContentLang): AdmissionFormText {
  const [text, setText] = useState<AdmissionFormText>(() => getAdmissionFormText(lang));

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