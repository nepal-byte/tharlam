import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getAboutWhatWeDoText,
  type ContentLang,
  type AboutWhatWeDoText,
} from '../../../shared/aboutWhatWeDo';

export {
  ABOUT_WHAT_WE_DO_LANGUAGES,
  PILLAR_COUNT,
  ITEM_COUNT,
  hasAboutWhatWeDoOverride,
  resetAboutWhatWeDoText,
  saveAboutWhatWeDoText,
  type ContentLang,
  type AboutWhatWeDoText,
  type WhatWeDoPillar,
  type WhatWeDoItem,
} from '../../../shared/aboutWhatWeDo';

export function useAboutWhatWeDoText(lang: ContentLang): AboutWhatWeDoText {
  const [text, setText] = useState<AboutWhatWeDoText>(() => getAboutWhatWeDoText(lang));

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