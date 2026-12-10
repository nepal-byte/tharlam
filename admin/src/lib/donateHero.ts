import { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getDonateHeroText,
  getDonateHeroImage,
  type ContentLang,
  type DonateHeroText,
} from '../../../shared/donateHero';

export {
  DONATE_HERO_LANGUAGES,
  hasDonateHeroOverride,
  resetDonateHeroText,
  saveDonateHeroText,
  resetDonateHeroImage,
  saveDonateHeroImage,
  type ContentLang,
  type DonateHeroText,
} from '../../../shared/donateHero';

export function useDonateHeroText(lang: ContentLang): DonateHeroText {
  const [text, setText] = useState<DonateHeroText>(() => getDonateHeroText(lang));

  const refresh = useCallback(() => setText(getDonateHeroText(lang)), [lang]);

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

export function useDonateHeroImage(): string | null {
  const [image, setImage] = useState<string | null>(() => getDonateHeroImage());

  const refresh = useCallback(() => setImage(getDonateHeroImage()), []);

  useEffect(() => {
    refresh();
    window.addEventListener(CONTENT_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CONTENT_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return image;
}