import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getDonateCtaText,
  type ContentLang,
  type DonateCtaText,
} from '../../../shared/donateCta';

export {
  DONATE_CTA_LANGUAGES,
  hasDonateCtaOverride,
  resetDonateCtaText,
  saveDonateCtaText,
  type ContentLang,
  type DonateCtaText,
} from '../../../shared/donateCta';

export function useDonateCtaText(lang: ContentLang): DonateCtaText {
  const [text, setText] = useState<DonateCtaText>(() => getDonateCtaText(lang));

  const refresh = useCallback(() => setText(getDonateCtaText(lang)), [lang]);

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