import PlaceholderImage from '../PlaceholderImage';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useAboutRootsText } from '../../lib/aboutRoots';

export default function AboutRoots() {
  const { lang } = useLanguage();
  const content = useAboutRootsText(lang);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section>
      <div lang={lang} style={fontStyle} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

        {/* LEFT SIDE: Sticky Image */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 sticky-slide-left mb-8 lg:mb-0">
          <div className="eyebrow-row">
            <div className="eyebrow-rule" />
            <span className="eyebrow">
              {content.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05] mb-6">
            {content.title1}
            <br />
            <span className="text-neutral-400">
              {content.title2}
            </span>
          </h2>
          <div className="media-frame mb-3">
            <PlaceholderImage
              label={content.imageLabel}
              className="aspect-[4/3] w-full"
            />
          </div>
          <p className="text-xs text-neutral-400 text-center">
            {content.imageCaption}
          </p>
        </div>

        {/* RIGHT SIDE: Scrollable Box */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="lg:max-h-[550px] lg:overflow-y-auto lg:pr-6 pb-4 custom-scrollbar">
            {content.milestones.map((milestone, index) => (
              <div key={index} className={`pb-8 ${index !== content.milestones.length - 1 ? 'border-b border-neutral-200 mb-8' : 'pt-8'}`}>
                <span className="font-display text-4xl md:text-5xl font-bold text-neutral-200">
                  {milestone.year}
                </span>
                <h3 className="font-display text-xl md:text-2xl font-bold mt-2 mb-3">
                  {milestone.title}
                </h3>
                <p className="text-neutral-700 text-sm md:text-base leading-relaxed mb-3">
                  {milestone.p1}
                </p>
                <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                  {milestone.p2}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}