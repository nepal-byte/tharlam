import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAboutWhoWeAreText,
  getAboutWhoWeAreImage,
  type ContentLang,
  type AboutWhoWeAreText,
} from '../../../shared/aboutWhoWeAre';

export {
  ABOUT_WHO_WE_ARE_LANGUAGES,
  hasAboutWhoWeAreOverride,
  resetAboutWhoWeAreText,
  saveAboutWhoWeAreText,
  resetAboutWhoWeAreImage,
  saveAboutWhoWeAreImage,
  type ContentLang,
  type AboutWhoWeAreText,
} from '../../../shared/aboutWhoWeAre';

/** Re-reads saved admin edits when they change in this or another tab. */
export function useAboutWhoWeAreText(lang: ContentLang): AboutWhoWeAreText {
  const [text, setText] = useState<AboutWhoWeAreText>(() => getAboutWhoWeAreText(lang));

  const refresh = useCallback(() => setText(getAboutWhoWeAreText(lang)), [lang]);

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

export function useAboutWhoWeAreImage(): string | null {
  const [image, setImage] = useState<string | null>(() => getAboutWhoWeAreImage());

  const refresh = useCallback(() => setImage(getAboutWhoWeAreImage()), []);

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