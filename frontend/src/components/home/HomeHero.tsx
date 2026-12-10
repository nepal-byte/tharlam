import { useLanguage } from '../../i18n';
import { useHomeHeroImage, useHomeHeroText } from '../../lib/homeHero';
import { HOME_HERO_DEFAULT_IMAGE } from '../../../../shared/homeHero';

export default function HomeHero() {
  const { lang } = useLanguage();
  const { imageLabel } = useHomeHeroText(lang);
  const customImage = useHomeHeroImage();
  const src = customImage || HOME_HERO_DEFAULT_IMAGE;

  return (
    <section className="relative w-full overflow-hidden mt-16 md:mt-28 bg-white">
      {/* DESKTOP IMAGE */}
      <div className="hidden md:block w-full h-[60vh]">
        <img
          src={src}
          alt={imageLabel}
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* MOBILE IMAGE */}
      <div className="block md:hidden w-full">
        <img
          src={src}
          alt={imageLabel}
          className="w-full h-auto max-h-[70vh] object-cover object-center"
        />
      </div>
    </section>
  );
}