import PlaceholderImage from '../PlaceholderImage';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useAboutWhoWeAreText, useAboutWhoWeAreImage } from '../../lib/aboutWhoWeAre';

export default function AboutWhoWeAre() {
  const { lang } = useLanguage();
  const content = useAboutWhoWeAreText(lang);
  const image = useAboutWhoWeAreImage();

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section bg="neutral">
      <div className="relative">
        <div className="float-left w-full lg:w-[45%] mr-0 lg:mr-8 mb-6 lg:mb-0 sticky-slide-left">
          {image ? (
            <img
              src={image}
              alt={content.imageLabel}
              className="media-frame aspect-[16/9] object-cover w-full"
            />
          ) : (
            <PlaceholderImage
              label={content.imageLabel}
              className="media-frame aspect-[16/9]"
            />
          )}
        </div>
        <div className="sticky-slide-right" lang={lang} style={fontStyle}>
          <div className="eyebrow-row">
            <div className="eyebrow-rule" />
            <span className="eyebrow">
              {content.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05] mb-6">
            {content.title}
          </h2>
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed mb-4">
            {content.p1}
          </p>
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed mb-4">
            {content.p2}
          </p>
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
            {content.p3}
          </p>
        </div>
        <div className="clear-both"></div>
      </div>
    </Section>
  );
}