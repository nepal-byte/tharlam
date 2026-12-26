import type { ContentLang, AboutWhoWeAreText as AboutWhoWeAreData } from '../../../../shared/aboutWhoWeAre';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function AboutWhoWeAre({ content, lang = 'en', image = null }: {
  content: AboutWhoWeAreData;
  lang?: ContentLang;
  image?: string | null;
}) {
  return (
    <div className="card card-muted p-5">
      <div lang={lang} style={fonts[lang]} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {image ? (
            <img src={image} alt={content.imageLabel} className="aspect-[16/9] w-full rounded-xl object-cover" />
          ) : (
            <div className="flex aspect-[16/9] w-full items-center justify-center rounded-xl bg-neutral-200 px-3 text-center text-xs text-neutral-500 dark:bg-neutral-700 dark:text-neutral-300">
              {content.imageLabel}
            </div>
          )}
        </div>
        <div className="lg:col-span-7">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-bodydark">
              {content.eyebrow}
            </span>
          </div>
          <h2 className="page-title">
            {content.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-body">{content.p1}</p>
          <p className="mt-3 text-sm leading-relaxed text-body">{content.p2}</p>
          <p className="mt-3 text-sm leading-relaxed text-body">{content.p3}</p>
        </div>
      </div>
    </div>
  );
}