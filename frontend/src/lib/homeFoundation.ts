// tharlam-school/frontend/src/lib/homeFoundation.ts
import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeFoundationImage,
  getHomeFoundationOverrides,
  type ContentLang,
  type FoundationText,
} from '../../../shared/homeFoundation';

export * from '../../../shared/homeFoundation';

/** Keeps the section photo in sync with admin uploads/removals. */
export function useHomeFoundationImage(): string | null {
  const [image, setImage] = useState<string | null>(getHomeFoundationImage);

  const refresh = useCallback(() => setImage(getHomeFoundationImage()), []);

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

/** Keeps the public section in sync with admin uploads/removals. */
export function useHomeFoundationOverrides(lang: ContentLang): Partial<FoundationText> {
  const [overrides, setOverrides] = useState<Partial<FoundationText>>(
    () => getHomeFoundationOverrides()[lang] ?? {}
  );

  const refresh = useCallback(
    () => setOverrides(getHomeFoundationOverrides()[lang] ?? {}),
    [lang]
  );

  useEffect(() => {
    refresh();
    window.addEventListener(CONTENT_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CONTENT_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return overrides;
}
