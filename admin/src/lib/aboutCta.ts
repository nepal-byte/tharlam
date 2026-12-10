import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAboutCtaText,
  type ContentLang,
  type AboutCtaText,
} from '../../../shared/aboutCta';

export {
  ABOUT_CTA_LANGUAGES,
  hasAboutCtaOverride,
  resetAboutCtaText,
  saveAboutCtaText,
  type ContentLang,
  type AboutCtaText,
} from '../../../shared/aboutCta';

export function useAboutCtaText(lang: ContentLang): AboutCtaText {
  const [text, setText] = useState<AboutCtaText>(() => getAboutCtaText(lang));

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