import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAboutHeroText,
  getAboutHeroImage,
  type ContentLang,
  type AboutHeroText,
} from '../../../shared/aboutHero';

export {
  ABOUT_HERO_LANGUAGES,
  hasAboutHeroOverride,
  resetAboutHeroText,
  saveAboutHeroText,
  resetAboutHeroImage,
  saveAboutHeroImage,
  type ContentLang,
  type AboutHeroText,
} from '../../../shared/aboutHero';

export function useAboutHeroText(lang: ContentLang): AboutHeroText {
  const [text, setText] = useState<AboutHeroText>(() => getAboutHeroText(lang));

  const refresh = useCallback(() => setText(getAboutHeroText(lang)), [lang]);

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

export function useAboutHeroImage(): string | null {
  const [image, setImage] = useState<string | null>(() => getAboutHeroImage());

  const refresh = useCallback(() => setImage(getAboutHeroImage()), []);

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