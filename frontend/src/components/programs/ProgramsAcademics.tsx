import PlaceholderImage from '../PlaceholderImage';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useProgramsAcademicsText, useProgramsAcademicsImage } from '../../lib/programsAcademics';

export default function ProgramsAcademics() {
  const { lang } = useLanguage();
  const content = useProgramsAcademicsText(lang);
  const image = useProgramsAcademicsImage();

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Left Side: Sticky Image */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 sticky-slide-left">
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
          {image ? (
            <img
              src={image}
              alt={content.imageLabel}
              className="media-frame aspect-[16/11] w-full mt-4 object-cover"
            />
          ) : (
            <PlaceholderImage
              label={content.imageLabel}
              className="media-frame aspect-[16/11] w-full mt-4"
            />
          )}
        </div>

        {/* Right Side: Internal Scrollbar */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="lg:max-h-[calc(100vh-200px)] lg:overflow-y-auto pr-2 lg:pr-4 pb-4 scrollbar-thin scrollbar-thumb-neutral-300 scrollbar-track-transparent">
            <div className="space-y-8 lg:space-y-10 sticky-slide-right py-2" lang={lang} style={fontStyle}>
              
              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-3">
                  {content.alignmentTitle}
                </h3>
                <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                  {content.alignmentBody}
                </p>
              </div>

              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-3">
                  {content.subjectsTitle}
                </h3>
                <p className="text-neutral-600 text-sm md:text-base leading-relaxed mb-4">
                  {content.subjectsIntro}
                </p>
                <ul className="space-y-2 text-neutral-600 text-sm md:text-base">
                  {content.subjectsItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-black mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-3">
                  {content.teachingTitle}
                </h3>
                <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                  {content.teachingBody}
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </Section>
  );
}