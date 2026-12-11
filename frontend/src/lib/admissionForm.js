// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonText } from './contentDb';
import { admissionFormDefaults } from '../../../shared/admissionForm';

export function useAdmissionFormText(lang) {
  return useSingletonText('admission_form', lang, admissionFormDefaults);
}
