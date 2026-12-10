import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PlaceholderImage from '../PlaceholderImage';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useHomeIntroImage, useHomeIntroText } from '../../lib/homeIntro';
import { homeIntroDefaults, type HomeIntroField } from '../../../../shared/homeIntro';

export default function HomeIntro() {
  const { t, lang } = useLanguage();
  const saved = useHomeIntroText(lang);
  const imageUrl = useHomeIntroImage();

  const text = (field: HomeIntroField, key: string) => saved[field] || t(key, homeIntroDefaults[lang][field]);
  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12" lang={lang} style={fontStyle}>
        
        <div className="lg:col-span-5 lg:sticky lg:top-28 sticky-slide-left">
          <div className="eyebrow-row">
            <div className="eyebrow-rule" />
            <span className="eyebrow">
              {text('eyebrow', 'home.intro.eyebrow')}
            </span>
          </div>

          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05] mb-6">
            {text('title1', 'home.intro.title1')}
            <br />
            <span className="text-neutral-400">{text('title2', 'home.intro.title2')}</span>
          </h2>

          <div className="media-frame">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={saved.imageLabel || homeIntroDefaults[lang].imageLabel}
                className="aspect-[4/2.3] w-full object-cover"
              />
            ) : (
              <PlaceholderImage label={saved.imageLabel || homeIntroDefaults[lang].imageLabel} className="aspect-[4/2.3] w-full" />
            )}
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="lg:max-h-[calc(100vh-200px)] lg:overflow-y-auto pr-2 lg:pr-4 pb-4 scrollbar-thin scrollbar-thumb-neutral-300 scrollbar-track-transparent">
            <div className="lg:pt-2 space-y-5 lg:space-y-6 sticky-slide-right">
              
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                {text('p1', 'home.intro.p1')}
              </p>

              <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                {text('p2', 'home.intro.p2')}
              </p>

              <div className="border-l-2 border-black pl-4 lg:pl-6 my-6">
                <p className="font-display text-lg md:text-xl font-medium text-black italic">
                  {text('quote', 'home.intro.quote')}
                </p>
              </div>

              <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                {text('p3', 'home.intro.p3')}
              </p>

              <div className="mt-6 flex gap-3">
                <Link
                  to="/about"
                  className="btn btn-primary"
                >
                  {text('btnMore', 'home.intro.btnMore')}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </Section>
  );
}
