import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getDonateBankText,
  type ContentLang,
  type DonateBankText,
} from '../../../shared/donateBank';

export {
  DONATE_BANK_LANGUAGES,
  hasDonateBankOverride,
  resetDonateBankText,
  saveDonateBankText,
  type ContentLang,
  type DonateBankText,
} from '../../../shared/donateBank';

export function useDonateBankText(lang: ContentLang): DonateBankText {
  const [text, setText] = useState<DonateBankText>(() => getDonateBankText(lang));

  const refresh = useCallback(() => setText(getDonateBankText(lang)), [lang]);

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