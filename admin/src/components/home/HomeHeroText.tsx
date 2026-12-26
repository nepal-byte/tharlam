import type { ContentLang, HomeHeroText as HomeHeroTextData } from '../../../../shared/homeHeroText';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function HomeHeroText({ content, lang = 'en' }: {
  content: HomeHeroTextData;
  lang?: ContentLang;
}) {
  return (
    <div className="subcard bg-white dark:border-graydark dark:bg-boxdark-2">
      <div className="border-b border-border px-5 py-6 dark:border-graydark" lang={lang} style={fonts[lang]}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-row gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black px-4 py-2.5 text-xs font-bold text-white dark:bg-neutral-700">
              {content.applyLabel}
              <span aria-hidden className="text-[10px]">↗</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-neutral-300 px-4 py-2.5 text-xs font-bold text-black dark:border-neutral-600 dark:text-white">
              {content.exploreLabel}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-3 text-left">
            {content.stats.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col border-l-2 border-neutral-300 pl-3 dark:border-neutral-600"
              >
                <span className="text-xl font-bold text-black dark:text-white">{stat.value}</span>
                <span className="text-[9px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}