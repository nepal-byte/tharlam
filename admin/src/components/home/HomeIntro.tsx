import type { ContentLang, HomeIntroText } from '../../../../shared/homeIntro';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function HomeIntro({ content, lang = 'en', imageUrl = null }: {
  content: HomeIntroText;
  lang?: ContentLang;
  imageUrl?: string | null;
}) {
  return (
    <div className="card card-muted p-5">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12" lang={lang} style={fonts[lang]}>
        <div className="lg:col-span-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-bodydark">
              {content.eyebrow}
            </span>
          </div>
          <h2 className="mb-4 page-title">
            {content.title1}
            <br />
            <span className="text-neutral-400">{content.title2}</span>
          </h2>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={content.imageLabel}
              className="aspect-[4/2.3] w-full rounded-xl object-cover"
            />
          ) : (
            <div className="flex aspect-[4/2.3] w-full items-center justify-center rounded-xl bg-neutral-200 text-xs text-neutral-500 dark:bg-neutral-700 dark:text-neutral-300">
              {content.imageLabel}
            </div>
          )}
        </div>

        <div className="space-y-4 lg:col-span-6 lg:col-start-7">
          <p className="text-sm leading-relaxed text-body">{content.p1}</p>
          <p className="text-sm leading-relaxed text-body">{content.p2}</p>
          <div className="border-l-2 border-black py-1 pl-4 dark:border-white">
            <p className="text-base italic text-black dark:text-white">{content.quote}</p>
          </div>
          <p className="text-sm leading-relaxed text-body">{content.p3}</p>
          <span className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-semibold text-white dark:bg-neutral-700">
            {content.btnMore} &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}
