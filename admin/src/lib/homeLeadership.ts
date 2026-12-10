import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeLeadershipImages,
  getHomeLeadershipText,
  type ContentLang,
  type HomeLeadershipText,
} from '../../../shared/homeLeadership';

export {
  HOME_LEADERSHIP_LANGUAGES,
  LEADER_COUNT,
  MESSAGE_PARAGRAPHS,
  hasHomeLeadershipOverride,
  resetHomeLeadershipImage,
  resetHomeLeadershipText,
  saveHomeLeadershipImage,
  saveHomeLeadershipText,
  type ContentLang,
  type HomeLeadershipText,
  type LeaderText,
} from '../../../shared/homeLeadership';

/** Re-reads saved admin edits when they change in this or another tab. */
export function useHomeLeadershipText(lang: ContentLang): HomeLeadershipText {
  const [text, setText] = useState<HomeLeadershipText>(() => getHomeLeadershipText(lang));

  const refresh = useCallback(() => setText(getHomeLeadershipText(lang)), [lang]);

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

export function useHomeLeadershipImages(): (string | null)[] {
  const [images, setImages] = useState<(string | null)[]>(() => getHomeLeadershipImages());

  const refresh = useCallback(() => setImages(getHomeLeadershipImages()), []);

  useEffect(() => {
    refresh();
    window.addEventListener(CONTENT_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CONTENT_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return images;
}