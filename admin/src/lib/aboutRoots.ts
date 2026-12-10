import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAboutRootsText,
  type ContentLang,
  type AboutRootsText,
} from '../../../shared/aboutRoots';

export {
  ABOUT_ROOTS_LANGUAGES,
  MILESTONE_COUNT,
  hasAboutRootsOverride,
  resetAboutRootsText,
  saveAboutRootsText,
  type ContentLang,
  type AboutRootsText,
  type MilestoneText,
} from '../../../shared/aboutRoots';

/** Re-reads saved admin edits when they change in this or another tab. */
export function useAboutRootsText(lang: ContentLang): AboutRootsText {
  const [text, setText] = useState<AboutRootsText>(() => getAboutRootsText(lang));

  const refresh = useCallback(() => setText(getAboutRootsText(lang)), [lang]);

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