import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useExpensesText } from '../../lib/expenses';

export default function Expenses() {
  const { lang } = useLanguage();
  const content = useExpensesText(lang);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section bg="neutral">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-8 lg:mb-12" lang={lang} style={fontStyle}>
        {/* Left — eyebrow + heading + intro */}
        <div className="lg:col-span-3 sticky-slide-left">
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

          <p className="text-neutral-700 text-sm md:text-base leading-relaxed font-light mt-6">
            {content.intro}
          </p>
        </div>

        {/* Right — stats band + covered list */}
        <div className="lg:col-span-9 lg:col-start-4 space-y-8 lg:space-y-12">
          {/* Stats band */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-neutral-200 card overflow-hidden">
            {content.stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white p-5 md:p-6 flex flex-col justify-between min-h-[130px]"
              >
                <span className="font-display text-base md:text-lg font-bold tracking-tighter leading-tight">
                  {stat.value}
                </span>
                <span className="eyebrow mt-3">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Covered list */}
          <div className="border-l-2 border-black pl-4 md:pl-6">
            <h4 className="font-display text-sm md:text-base font-bold mb-3">
              {content.coveredTitle}
            </h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
              {content.coveredItems.map((item, index) => (
                <li
                  key={index}
                  className="text-neutral-600 text-xs md:text-sm leading-relaxed flex items-start gap-2"
                >
                  <span className="text-neutral-400 mt-[2px]">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}