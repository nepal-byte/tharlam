import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getStudentsDistrictsText,
  getStudentsDistrictImages,
  type ContentLang,
  type StudentsDistrictsText,
} from '../../../shared/studentsDistricts';

export {
  STUDENTS_DISTRICTS_LANGUAGES,
  DISTRICT_IMAGE_COUNTS,
  hasStudentsDistrictsOverride,
  resetStudentsDistrictsText,
  saveStudentsDistrictsText,
  saveStudentsDistrictImage,
  resetStudentsDistrictImage,
  type ContentLang,
  type StudentsDistrictsText,
  type DistrictItem,
} from '../../../shared/studentsDistricts';

export function useStudentsDistrictsText(lang: ContentLang): StudentsDistrictsText {
  const [text, setText] = useState<StudentsDistrictsText>(() => getStudentsDistrictsText(lang));

  const refresh = useCallback(() => setText(getStudentsDistrictsText(lang)), [lang]);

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

export function useStudentsDistrictImages(districtIndex: number): (string | null)[] {
  const [images, setImages] = useState<(string | null)[]>(() => getStudentsDistrictImages(districtIndex));

  const refresh = useCallback(() => setImages(getStudentsDistrictImages(districtIndex)), [districtIndex]);

  useEffect(() => {
    refresh();
    window.addEventListener(CONTENT_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CONTENT_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return images;
}