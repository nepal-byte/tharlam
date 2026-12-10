import { useState } from 'react';
import PlaceholderImage from '../PlaceholderImage';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useAboutGuidanceText } from '../../lib/aboutGuidance';

export default function AboutGuidance() {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const content = useAboutGuidanceText(lang);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  const activeItem = content.items[activeIndex] ?? content.items[0];

  return (
    <Section>
      <div lang={lang} style={fontStyle}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-10 lg:mb-14 items-center">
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
              <span className="text-neutral-400">
                {content.title2}
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 justify-start lg:justify-end">
            {content.items.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full font-display font-bold text-sm md:text-base transition-all flex items-center justify-center ${
                  activeIndex === index
                    ? 'bg-black text-white scale-110 shadow-lg'
                    : 'bg-white text-neutral-400 border border-neutral-200 hover:border-black hover:text-black'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12 items-start">
          <div className="md:col-span-2">
            <PlaceholderImage label={activeItem.title} className="media-frame aspect-[16/10] w-full" />
          </div>

          <div className="md:col-span-3">
            <div className="mb-4">
              <span className="font-display text-4xl md:text-5xl font-bold text-neutral-200">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-xl md:text-2xl lg:text-3xl font-bold mt-2">
                {activeItem.title}
              </h3>
            </div>
            <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
              {activeItem.content}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}