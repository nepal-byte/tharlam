import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useHomeCtaText } from '../../lib/homeCta';

export default function HomeCTA() {
  const { lang } = useLanguage();
  const content = useHomeCtaText(lang);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section bg="black" center>
      <div lang={lang} style={fontStyle}>
        <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter mb-6 sticky-fade-in">
          {content.title1}
          <br />
          <span className="text-neutral-500">{content.title2}</span>
        </h2>
        <p className="text-neutral-400 text-sm md:text-base max-w-2xl mx-auto mb-8 sticky-fade-in">
          {content.body}
        </p>
        <Link
          to="/admission"
          className="btn btn-inverse sticky-scale-in"
        >
          {content.btn}
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </Section>
  );
}