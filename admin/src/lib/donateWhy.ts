import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getDonateWhyText,
  type ContentLang,
  type DonateWhyText,
} from '../../../shared/donateWhy';

export {
  DONATE_WHY_LANGUAGES,
  WHY_CARD_COUNT,
  hasDonateWhyOverride,
  resetDonateWhyText,
  saveDonateWhyText,
  type ContentLang,
  type DonateWhyText,
  type WhyCard,
} from '../../../shared/donateWhy';

export function useDonateWhyText(lang: ContentLang): DonateWhyText {
  const [text, setText] = useState<DonateWhyText>(() => getDonateWhyText(lang));

  const refresh = useCallback(() => setText(getDonateWhyText(lang)), [lang]);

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