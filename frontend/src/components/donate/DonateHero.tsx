import PlaceholderImage from '../PlaceholderImage';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useDonateHeroText, useDonateHeroImage } from '../../lib/donateHero';

export default function DonateHero() {
  const { lang } = useLanguage();
  const content = useDonateHeroText(lang);
  const image = useDonateHeroImage();

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section bg="neutral">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="sticky-slide-left" lang={lang} style={fontStyle}>
          <div className="eyebrow-row">
            <div className="eyebrow-rule" />
            <span className="eyebrow">
              {content.eyebrow}
            </span>
          </div>
          
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter leading-[1.05] mb-6">
            {content.title1}
            <br />
            <span className="text-neutral-400">
              {content.title2}
            </span>
          </h1>
          <p className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-xl">
            {content.body}
          </p>
        </div>
        <div className="sticky-slide-right">
          {image ? (
            <img
              src={image}
              alt={content.imageLabel}
              className="media-frame aspect-[16/11] w-full object-cover"
            />
          ) : (
            <PlaceholderImage
              label={content.imageLabel}
              className="media-frame aspect-[16/11] w-full"
            />
          )}
        </div>
      </div>
    </Section>
  );
}