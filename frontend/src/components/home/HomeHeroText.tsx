import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { useHomeHeroText } from '../../lib/homeHeroText';

export default function HomeHeroText() {
  const { lang } = useLanguage();
  const content = useHomeHeroText(lang);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <section className="w-full bg-neutral-50 relative z-20 py-6 md:py-10 border-b border-neutral-200">
      <div
        lang={lang}
        style={fontStyle}
        className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8"
      >
        {/* 1. BUTTONS SECTION */}
        <div className="flex flex-row gap-2 sm:gap-3 w-full lg:w-auto shrink-0">
          <Link
            to="/admission"
            className="group hero-btn hero-btn-primary shadow-sm"
          >
            {content.applyLabel}
            <ArrowUpRight
              size={12}
              className="sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </Link>

          <Link
            to="/about"
            className="hero-btn hero-btn-secondary"
          >
            {content.exploreLabel}
          </Link>
        </div>

        {/* 2. STATS SECTION */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-8 w-full lg:w-auto text-center lg:text-left">
          {content.stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center lg:items-start lg:border-l-2 lg:border-neutral-300 lg:pl-6"
            >
              <span className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-black mb-0.5 sm:mb-1">
                {stat.value}
              </span>
              <span className="text-[8px] sm:text-[9px] md:text-[10px] text-neutral-500 uppercase tracking-wider font-semibold leading-tight">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}