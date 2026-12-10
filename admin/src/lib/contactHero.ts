import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getContactHeroText,
  type ContentLang,
  type ContactHeroText,
} from '../../../shared/contactHero';

export {
  CONTACT_HERO_LANGUAGES,
  hasContactHeroOverride,
  resetContactHeroText,
  saveContactHeroText,
  type ContentLang,
  type ContactHeroText,
} from '../../../shared/contactHero';

export function useContactHeroText(lang: ContentLang): ContactHeroText {
  const [text, setText] = useState<ContactHeroText>(() => getContactHeroText(lang));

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