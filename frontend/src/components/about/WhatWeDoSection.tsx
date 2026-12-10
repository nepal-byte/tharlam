import { useState } from 'react';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useAboutWhatWeDoText } from '../../lib/aboutWhatWeDo';

export default function AboutWhatWeDo() {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const content = useAboutWhatWeDoText(lang);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  const activePillar = content.pillars[activeIndex] ?? content.pillars[0];

  return (
    <Section bg="neutral">
      <div lang={lang} style={fontStyle}>
        <div className="eyebrow-row">
          <div className="eyebrow-rule" />
          <span className="eyebrow">
            {content.eyebrow}
          </span>
        </div>

        <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05] mb-4">
          {content.title1}
          <br />
          <span className="text-neutral-400">
            {content.title2}
          </span>
        </h2>

        <p className="text-neutral-600 text-sm md:text-base leading-relaxed max-w-3xl mb-8 lg:mb-12">
          {content.body}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-3">
            <div className="flex flex-row lg:flex-col gap-2 sm:gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:sticky lg:top-28">
              {content.pillars.map((pillar, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`group flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all whitespace-nowrap lg:whitespace-normal ${
                    activeIndex === index
                      ? 'bg-black text-white'
                      : 'bg-white text-neutral-500 border border-neutral-200 hover:border-black hover:text-black'
                  }`}
                >
                  <span className={`font-display font-bold text-sm md:text-base ${activeIndex === index ? 'text-white' : 'text-neutral-400'}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={`text-sm md:text-base font-medium ${activeIndex === index ? 'text-white' : 'text-neutral-700'}`}>
                    {pillar.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-9">
            <div className="mb-6 lg:mb-8">
              <h3 className="font-display text-xl md:text-2xl lg:text-3xl font-bold">
                {activePillar.title}
              </h3>
            </div>

            <div className="space-y-6 lg:space-y-8">
              {activePillar.items.map((item, index) => (
                <div key={index} className="border-l-2 border-black pl-4 lg:pl-6">
                  <h4 className="font-semibold text-neutral-900 text-base lg:text-lg mb-2">
                    {item.heading}
                  </h4>
                  <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                    {item.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}