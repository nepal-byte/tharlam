import { useState } from 'react';
import PlaceholderImage from '../PlaceholderImage';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useHomeLeadershipImages, useHomeLeadershipText } from '../../lib/homeLeadership';

export default function HomeLeadership() {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const content = useHomeLeadershipText(lang);
  const images = useHomeLeadershipImages();

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  const leaders = content.leaders;
  const currentLeader = leaders[activeIndex] ?? leaders[0];
  const currentImage = images[activeIndex] ?? null;

  return (
    <Section>
      <div lang={lang} style={fontStyle}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-8 lg:mb-12">
          <div>
            <div className="eyebrow-row">
              <div className="eyebrow-rule" />
              <span className="eyebrow">
                {content.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05]">
              {content.title1}
              <br />
              <span className="text-neutral-400">{content.title2}</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {leaders.map((leader, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                aria-label={`View message from ${leader.name}`}
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full font-display font-bold text-sm md:text-base transition-all flex items-center justify-center ${
                  activeIndex === index
                    ? 'bg-black text-white'
                    : 'bg-white text-neutral-400 border border-neutral-200 hover:border-black hover:text-black'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Left Side: Sticky Image */}
          <div className="md:col-span-2 md:sticky md:top-28">
            {currentImage ? (
              <img
                src={currentImage}
                alt={currentLeader.imageLabel}
                className="media-frame aspect-[4/3] sm:aspect-square w-full object-cover"
              />
            ) : (
              <PlaceholderImage
                label={currentLeader.imageLabel}
                className="media-frame aspect-[4/3] sm:aspect-square w-full"
              />
            )}
          </div>

          {/* Right Side: Internal Scrollbar */}
          <div className="md:col-span-3">
            <div className="lg:max-h-[calc(100vh-200px)] lg:overflow-y-auto pr-2 lg:pr-4 pb-4 scrollbar-thin scrollbar-thumb-neutral-300 scrollbar-track-transparent">
              <div className="mb-6">
                <span className="font-display text-4xl md:text-5xl font-bold text-neutral-200">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-xl md:text-2xl lg:text-3xl font-bold mt-2">
                  {currentLeader.name}
                </h3>
                <p className="text-sm md:text-base text-neutral-500 mt-1">
                  {currentLeader.role}
                </p>
              </div>

              <div className="space-y-4 lg:space-y-5">
                {currentLeader.message.map((paragraph, idx) => (
                  <p key={idx} className="text-neutral-600 text-sm md:text-base leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-6 lg:mt-8 pt-6 lg:pt-8 border-t border-neutral-200">
                <p className="text-neutral-500 text-sm md:text-base italic leading-relaxed">
                  "{currentLeader.inspiration}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}