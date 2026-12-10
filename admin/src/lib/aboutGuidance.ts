import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAboutGuidanceText,
  type ContentLang,
  type AboutGuidanceText,
} from '../../../shared/aboutGuidance';

export {
  ABOUT_GUIDANCE_LANGUAGES,
  GUIDANCE_COUNT,
  hasAboutGuidanceOverride,
  resetAboutGuidanceText,
  saveAboutGuidanceText,
  type ContentLang,
  type AboutGuidanceText,
  type GuidanceItem,
} from '../../../shared/aboutGuidance';

export function useAboutGuidanceText(lang: ContentLang): AboutGuidanceText {
  const [text, setText] = useState<AboutGuidanceText>(() => getAboutGuidanceText(lang));

  const refresh = useCallback(() => setText(getAboutGuidanceText(lang)), [lang]);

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