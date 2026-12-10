import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAboutWhatWeDoText,
} from '../../../shared/aboutWhatWeDo';

export function useAboutWhatWeDoText(lang) {
  const [text, setText] = useState(() => getAboutWhatWeDoText(lang));

  const refresh = useCallback(() => setText(getAboutWhatWeDoText(lang)), [lang]);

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