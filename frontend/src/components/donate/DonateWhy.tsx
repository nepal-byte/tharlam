import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useDonateWhyText } from '../../lib/donateWhy';

export default function DonateWhy() {
  const { lang } = useLanguage();
  const content = useDonateWhyText(lang);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section>
      <div lang={lang} style={fontStyle}>
        <div className="eyebrow-row">
          <div className="eyebrow-rule" />
          <span className="eyebrow">
            {content.eyebrow}
          </span>
        </div>
        
        <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05] mb-8 lg:mb-12">
          {content.title1}
          <br />
          <span className="text-neutral-400">
            {content.title2}
          </span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {content.cards.map((card, index) => (
            <div key={index} className="border-l-2 border-black pl-4">
              <h3 className="font-display text-lg md:text-xl font-bold mb-2">
                {card.title}
              </h3>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}