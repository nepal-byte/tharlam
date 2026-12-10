import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getContactInfoText,
  type ContentLang,
  type ContactInfoAndFormText,
} from '../../../shared/contactInfoForm';

export {
  CONTACT_INFO_LANGUAGES,
  hasContactInfoOverride,
  resetContactInfoText,
  saveContactInfoText,
  type ContentLang,
  type ContactInfoAndFormText,
} from '../../../shared/contactInfoForm';

export function useContactInfoText(lang: ContentLang): ContactInfoAndFormText {
  const [text, setText] = useState<ContactInfoAndFormText>(() => getContactInfoText(lang));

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