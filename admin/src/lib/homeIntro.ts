import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeIntroImage,
  getHomeIntroText,
  type ContentLang,
  type HomeIntroText,
} from '../../../shared/homeIntro';

export {
  HOME_INTRO_LANGUAGES,
  getHomeIntroImage,
  hasHomeIntroOverride,
  resetHomeIntroImage,
  resetHomeIntroText,
  saveHomeIntroImage,
  saveHomeIntroText,
  type ContentLang,
  type HomeIntroField,
  type HomeIntroText,
} from '../../../shared/homeIntro';

/** Re-reads saved admin edits when they change in this or another tab. */
export function useHomeIntroText(lang: ContentLang): HomeIntroText {
  const [text, setText] = useState<HomeIntroText>(() => getHomeIntroText(lang));

  const refresh = useCallback(() => setText(getHomeIntroText(lang)), [lang]);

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

export function useHomeIntroImage(): string | null {
  const [image, setImage] = useState<string | null>(getHomeIntroImage);

  const refresh = useCallback(() => setImage(getHomeIntroImage()), []);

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
