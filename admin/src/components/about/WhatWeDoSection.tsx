import { useState } from 'react';
import type { ContentLang, AboutWhatWeDoText as AboutWhatWeDoData } from '../../../../shared/aboutWhatWeDo';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function AboutWhatWeDo({ content, lang = 'en' }: {
  content: AboutWhatWeDoData;
  lang?: ContentLang;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = content.pillars[activeIndex] ?? content.pillars[0];

  return (
    <div className="card card-muted p-5">
      <div lang={lang} style={fonts[lang]}>
        <div className="mb-6">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-bodydark">
              {content.eyebrow}
            </span>
          </div>
          <h2 className="page-title">
            {content.title1}
            <br />
            <span className="text-neutral-400">{content.title2}</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body">{content.body}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          <div className="flex flex-col gap-2 lg:col-span-1">
            {content.pillars.map((pillar, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                  activeIndex === index
                    ? 'bg-black text-white dark:bg-neutral-700'
                    : 'bg-gray text-bodydark hover:bg-gray-200 dark:bg-boxdark dark:hover:bg-graydark'
                }`}
              >
                <span className="text-xs font-bold opacity-70">{String(index + 1).padStart(2, '0')}</span>
                <span className="truncate">{pillar.title}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h3 className="text-lg font-bold text-black dark:text-white">{activePillar.title}</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {activePillar.items.map((item, index) => (
                <div key={index} className="subcard p-3 dark:border-graydark">
                  <h4 className="text-sm font-semibold text-black dark:text-white">{item.heading}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-body">{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}