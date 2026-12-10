import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeIntroImage,
  getHomeIntroText,
  type ContentLang,
  type HomeIntroText,
} from '../../../shared/homeIntro';

export type { ContentLang, HomeIntroText } from '../../../shared/homeIntro';

/** Re-reads admin edits when they change in this tab or another tab. */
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

/** Keeps the public image in sync with admin uploads/removals. */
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
