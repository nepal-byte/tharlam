// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImages, useSingletonText } from './contentDb';
import { studentsDistrictsDefaults } from '../../../shared/studentsDistricts';

export function useStudentsDistrictsText(lang) {
  return useSingletonText('students_districts', lang, studentsDistrictsDefaults);
}

/** @returns {(string | null)[]} */
export function useStudentsDistrictImages(districtIndex) {
  const all = useSingletonImages('students_districts', 'studentsDistrictImages');
  if (districtIndex === undefined) return all;
  const entry = all[districtIndex];
  if (Array.isArray(entry)) return entry;
  return entry ? [entry] : [];
}
