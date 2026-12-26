// Pass 7: Supabase-backed via contentDb (see contentDb.ts). Hook names/signatures preserved for components.
import { useSingletonImages, useSingletonText } from './contentDb';
import { studentsDistrictsDefaults, type ContentLang } from '../../../shared/studentsDistricts';

export function useStudentsDistrictsText(lang: ContentLang) {
  return useSingletonText('students_districts', lang, studentsDistrictsDefaults);
}

export function useStudentsDistrictImages(districtIndex?: number): (string | null)[] {
  const all = useSingletonImages('students_districts', 'studentsDistrictImages');
  if (districtIndex === undefined) return all;
  const entry = all[districtIndex];
  if (Array.isArray(entry)) return entry as unknown as (string | null)[];
  return entry ? [entry as string] : [];
}
