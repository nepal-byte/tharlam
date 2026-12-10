import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeLeadershipImages,
  getHomeLeadershipText,
} from '../../../shared/homeLeadership';

/** Re-reads admin edits when they change in this tab or another tab. */
export function useHomeLeadershipText(lang) {
  const [text, setText] = useState(() => getHomeLeadershipText(lang));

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

/** Keeps the leader photos in sync with admin uploads and removals. */
export function useHomeLeadershipImages() {
  const [images, setImages] = useState(() => getHomeLeadershipImages());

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