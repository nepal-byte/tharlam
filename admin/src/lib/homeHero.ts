import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeHeroImage,
  getHomeHeroText,
  type ContentLang,
  type HomeHeroText,
} from '../../../shared/homeHero';

export {
  HOME_HERO_DEFAULT_IMAGE,
  HOME_HERO_LANGUAGES,
  hasHomeHeroOverride,
  resetHomeHeroImage,
  resetHomeHeroText,
  saveHomeHeroImage,
  saveHomeHeroText,
  type ContentLang,
  type HomeHeroField,
  type HomeHeroText,
} from '../../../shared/homeHero';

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

export function useHomeHeroImage(): string | null {
  const [image, setImage] = useState<string | null>(() => getHomeHeroImage());

  const refresh = useCallback(() => setImage(getHomeHeroImage()), []);

  useEffect(() => {
    refresh();
    window.addEventListener(CONTENT_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CONTENT_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return image;
}