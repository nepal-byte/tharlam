import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useContactHeroText } from '../../lib/contactHero';

export default function ContactHero() {
  const { lang } = useLanguage();
  const content = useContactHeroText(lang);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section bg="neutral">
      <div className="max-w-3xl sticky-fade-in" lang={lang} style={fontStyle}>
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
        <p className="text-neutral-600 text-base md:text-lg leading-relaxed">
          {content.body}
        </p>
      </div>
    </Section>
  );
}