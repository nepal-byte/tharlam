import type { ContentLang, AdmissionHeroText as AdmissionHeroData } from '../../../../shared/admissionHero';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function AdmissionHero({ content, lang = 'en', image = null }: {
  content: AdmissionHeroData;
  lang?: ContentLang;
  image?: string | null;
}) {
  return (
    <div className="card card-muted p-5">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center">
        <div lang={lang} style={fonts[lang]}>
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-bodydark">
              {content.eyebrow}
            </span>
          </div>
          <h1 className="text-3xl font-bold leading-tight text-black dark:text-white">
            {content.title1}
            <br />
            <span className="text-neutral-400">{content.title2}</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-body">{content.body}</p>
        </div>
        <div>
          {image ? (
            <img src={image} alt={content.imageLabel} className="aspect-[16/11] w-full rounded-xl object-cover" />
          ) : (
            <div className="flex aspect-[16/11] w-full items-center justify-center rounded-xl bg-neutral-200 px-3 text-center text-xs text-neutral-500 dark:bg-neutral-700 dark:text-neutral-300">
              {content.imageLabel}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}