import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useProgramsGradeLevelsText } from '../../lib/programsGradeLevels';

export default function ProgramsGradeLevels() {
  const { lang } = useLanguage();
  const content = useProgramsGradeLevelsText(lang);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section bg="neutral">
      <div lang={lang} style={fontStyle}>
        <div className="mb-8 lg:mb-12">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {content.levels.map((level, levelIndex) => (
            <div
              key={levelIndex}
              className={`sticky-fade-in ${levelIndex === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <h3 className="font-display text-xl md:text-2xl font-bold mb-2">
                {level.title}
              </h3>
              <p className="text-neutral-500 text-sm mb-6">
                {level.range}
              </p>
              <div className="space-y-4">
                {level.bullets.map((bullet, i) => (
                  <div key={i} className="border-l-2 border-black pl-4">
                    <p className="text-neutral-700 text-sm md:text-base">
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}