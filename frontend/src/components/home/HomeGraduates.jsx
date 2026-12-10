import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useHomeGraduatesText } from '../../lib/homeGraduates';
import { homeGraduatesDefaults } from '../../../../shared/homeGraduates';

export default function HomeGraduates() {
  const { t, lang } = useLanguage();
  const saved = useHomeGraduatesText(lang);

  const text = (field, key) =>
    saved[field] || t(key, homeGraduatesDefaults[lang][field]);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  const stats = [
    {
      id: 'total',
      value: text('stat1Value', 'home.graduates.stats.total.value'),
      label: text('stat1Label', 'home.graduates.stats.total.label'),
    },
    {
      id: 'senior',
      value: text('stat2Value', 'home.graduates.stats.senior.value'),
      label: text('stat2Label', 'home.graduates.stats.senior.label'),
    },
  ];

  return (
    <Section bg="neutral">
      <div
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-8 lg:mb-12"
        lang={lang}
        style={fontStyle}
      >
        {/* Left — eyebrow, heading, intro */}
        <div className="lg:col-span-3 sticky-slide-left">
          <div className="eyebrow-row">
            <div className="eyebrow-rule" />
            <span className="eyebrow">
              {text('eyebrow', 'home.graduates.eyebrow')}
            </span>
          </div>

          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05]">
            {text('title1', 'home.graduates.title1')}
            <br />
            <span className="text-neutral-400">{text('title2', 'home.graduates.title2')}</span>
          </h2>

          <p className="text-neutral-700 text-sm md:text-base leading-relaxed font-light mt-6">
            {text('intro', 'home.graduates.intro')}
          </p>
        </div>

        {/* Right — stats + quote */}
        <div className="lg:col-span-9 lg:col-start-4 space-y-8 lg:space-y-12">
          {/* Stats band */}
          <div className="grid grid-cols-2 gap-px bg-neutral-200 card overflow-hidden">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="bg-white p-6 md:p-8 flex flex-col justify-between min-h-[130px]"
              >
                <span className="font-display text-4xl md:text-5xl font-bold tracking-tighter">
                  {stat.value}
                </span>
                <span className="eyebrow mt-3">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div className="border-l-2 border-black pl-6 md:pl-8">
            <span className="font-display text-2xl md:text-3xl font-bold text-neutral-300 leading-none">
              “
            </span>
            <blockquote className="font-display text-lg md:text-xl lg:text-2xl font-bold tracking-tight leading-snug mt-2">
              {text('quote', 'home.graduates.quote')}
            </blockquote>
            <p className="text-neutral-500 text-xs md:text-sm uppercase tracking-widest mt-4">
              {text('quoteAttribution', 'home.graduates.quoteAttribution')}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}