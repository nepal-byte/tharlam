import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeHeroText,
  type ContentLang,
  type HomeHeroText,
} from '../../../shared/homeHeroText';

export {
  HOME_HERO_TEXT_LANGUAGES,
  STAT_COUNT,
  hasHomeHeroTextOverride,
  resetHomeHeroText,
  saveHomeHeroText,
  type ContentLang,
  type HomeHeroText,
  type HeroStat,
} from '../../../shared/homeHeroText';

/** Re-reads saved admin edits when they change in this or another tab. */
export function useHomeHeroText(lang: ContentLang): HomeHeroText {
  const [text, setText] = useState<HomeHeroText>(() => getHomeHeroText(lang));

  const refresh = useCallback(() => setText(getHomeHeroText(lang)), [lang]);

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