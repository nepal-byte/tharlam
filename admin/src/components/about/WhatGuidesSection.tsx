import { useState } from 'react';
import type { ContentLang, AboutGuidanceText as AboutGuidanceData } from '../../../../shared/aboutGuidance';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function AboutGuidance({ content, lang = 'en' }: {
  content: AboutGuidanceData;
  lang?: ContentLang;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = content.items[activeIndex] ?? content.items[0];

  return (
    <div className="card card-muted p-5">
      <div lang={lang} style={fonts[lang]}>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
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
          </div>

          <div className="flex items-center gap-2">
            {content.items.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all ${
                  activeIndex === index
                    ? 'bg-black text-white dark:bg-neutral-700'
                    : 'border border-border bg-white text-neutral-400 hover:text-black dark:border-graydark dark:bg-boxdark dark:hover:text-white'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
          <div className="md:col-span-2">
            <div className="flex aspect-[16/10] w-full items-center justify-center rounded-xl bg-neutral-200 px-3 text-center text-xs text-neutral-500 dark:bg-neutral-700 dark:text-neutral-300">
              {activeItem.title}
            </div>
          </div>

          <div className="md:col-span-3">
            <span className="text-4xl font-bold text-neutral-200 dark:text-neutral-700">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-1 text-xl font-bold text-black dark:text-white">{activeItem.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-body">{activeItem.content}</p>
          </div>
        </div>
      </div>
    </div>
  );
}