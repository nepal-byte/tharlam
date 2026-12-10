import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getExpensesText,
  type ContentLang,
  type ExpensesText,
} from '../../../shared/expenses';

export {
  EXPENSES_LANGUAGES,
  STAT_COUNT,
  COVERED_COUNT,
  hasExpensesOverride,
  resetExpensesText,
  saveExpensesText,
  type ContentLang,
  type ExpensesText,
  type ExpenseStat,
} from '../../../shared/expenses';

export function useExpensesText(lang: ContentLang): ExpensesText {
  const [text, setText] = useState<ExpensesText>(() => getExpensesText(lang));

  const refresh = useCallback(() => setText(getExpensesText(lang)), [lang]);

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