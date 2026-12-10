import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeCtaText,
  type ContentLang,
  type HomeCtaText,
} from '../../../shared/homeCta';

export {
  HOME_CTA_LANGUAGES,
  hasHomeCtaOverride,
  resetHomeCtaText,
  saveHomeCtaText,
  type ContentLang,
  type HomeCtaText,
} from '../../../shared/homeCta';

/** Re-reads saved admin edits when they change in this or another tab. */
export function useHomeCtaText(lang: ContentLang): HomeCtaText {
  const [text, setText] = useState<HomeCtaText>(() => getHomeCtaText(lang));

  const refresh = useCallback(() => setText(getHomeCtaText(lang)), [lang]);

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