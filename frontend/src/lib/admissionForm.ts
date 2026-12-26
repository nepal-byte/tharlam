// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { admissionFormDefaults, type ContentLang } from '../../../shared/admissionForm';

export function useAdmissionFormText(lang: ContentLang) {
  return useSingletonText('admission_form', lang, admissionFormDefaults);
}
