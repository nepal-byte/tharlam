import { useEffect, useState } from 'react';
import { HOME_HERO_DEFAULT_IMAGE, type HomeHeroText } from '../../../../shared/homeHero';

export default function HomeHero({ content, imageUrl = null }: {
  content: HomeHeroText;
  imageUrl?: string | null;
}) {
  const src = imageUrl || HOME_HERO_DEFAULT_IMAGE;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div className="overflow-hidden subcard bg-white dark:border-graydark dark:bg-boxdark-2">
      {failed ? (
        <div className="flex aspect-[16/7] w-full items-center justify-center bg-neutral-200 px-3 text-center text-xs text-neutral-500 dark:bg-neutral-700 dark:text-neutral-300">
          {content.imageLabel}
        </div>
      ) : (
        <img
          src={src}
          alt={content.imageLabel}
          onError={() => setFailed(true)}
          className="aspect-[16/7] w-full object-cover object-center"
        />
      )}
    </div>
  );
}