import Section from '../Section';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { useAboutCtaText } from '../../lib/aboutCta';

export default function AboutCTA() {
  const { lang } = useLanguage();
  const content = useAboutCtaText(lang);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section bg="black" center>
      <div lang={lang} style={fontStyle}>
        <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter mb-6 sticky-fade-in text-white">
          {content.title}
        </h2>
        <p className="text-neutral-400 text-sm md:text-base max-w-2xl mx-auto mb-8 sticky-fade-in">
          {content.description}
        </p>
        <Link
          to="/contact"
          className="btn btn-inverse sticky-scale-in"
        >
          {content.button}
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </Section>
  );
}
