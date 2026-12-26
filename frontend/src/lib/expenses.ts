// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { expensesDefaults, type ContentLang } from '../../../shared/expenses';

export function useExpensesText(lang: ContentLang) {
  return useSingletonText('expenses', lang, expensesDefaults);
}
