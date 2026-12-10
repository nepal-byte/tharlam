import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getStudentsDistrictsText,
  getStudentsDistrictImages,
} from '../../../shared/studentsDistricts';

export function useStudentsDistrictsText(lang) {
  const [text, setText] = useState(() => getStudentsDistrictsText(lang));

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

export function useStudentsDistrictImages(districtIndex) {
  const [images, setImages] = useState(() => getStudentsDistrictImages(districtIndex));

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