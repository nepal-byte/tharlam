import PlaceholderImage from '../PlaceholderImage';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useStudentsHeroText, useStudentsHeroImage } from '../../lib/studentsHero';

export default function DistrictsHero() {
  const { lang } = useLanguage();
  const content = useStudentsHeroText(lang);
  const image = useStudentsHeroImage();

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section bg="neutral">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left side: Takes 5 columns */}
        <div className="lg:col-span-5 sticky-slide-left" lang={lang} style={fontStyle}>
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
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
            {content.p1}
          </p>
          <p className="text-neutral-600 text-sm md:text-base leading-relaxed mt-4">
            {content.p2}
          </p>
        </div>

        {/* Right side: Skipped to column 7 and takes 6 columns */}
        <div className="lg:col-span-6 lg:col-start-7 sticky-slide-right">
          {image ? (
            <img
              src={image}
              alt={content.imageLabel}
              className="media-frame aspect-[4/3] w-full object-cover"
            />
          ) : (
            <PlaceholderImage 
              label={content.imageLabel} 
              className="media-frame aspect-[4/3] w-full" 
            />
          )}
        </div>
        
      </div>
    </Section>
  );
}