// tharlam-school/admin/src/lib/homeFoundation.ts
import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getHomeFoundation,
  getHomeFoundationImage,
  getHomeFoundationOverrides,
  type ContentLang,
  type FoundationText,
} from '../../../shared/homeFoundation';

export * from '../../../shared/homeFoundation';

/** Re-reads saved admin edits when they change in this or another tab. */
export function useHomeFoundation(lang: ContentLang): FoundationText {
  const [content, setContent] = useState<FoundationText>(() => getHomeFoundation(lang));

  const refresh = useCallback(() => setContent(getHomeFoundation(lang)), [lang]);

  useEffect(() => {
    refresh();
    window.addEventListener(CONTENT_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CONTENT_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return content;
}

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

/** Only the fields the admin changed, used by the public site preview. */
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
