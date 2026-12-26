import type { ContentLang, FoundationText } from '../../../../shared/homeFoundation';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function HomeFoundation({ content, lang = 'en', imageUrl = null }: {
  content: FoundationText;
  lang?: ContentLang;
  imageUrl?: string | null;
}) {
  const photo = imageUrl ?? content.imageUrl ?? null;

  return (
    <div className="card card-muted p-5">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12" lang={lang} style={fonts[lang]}>
        {/* Left Column - Header & Image */}
        <div className="lg:col-span-4">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-bodydark" dir="auto">
              {content.eyebrow}
            </span>
          </div>
          <h2 className="mb-4 page-title" dir="auto">
            {content.title1}
            <br />
            <span className="text-neutral-400">{content.title2}</span>
          </h2>

          {photo ? (
            <img
              src={photo}
              alt={content.imageLabel}
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
          ) : (
            <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-neutral-200 text-xs text-neutral-500 dark:bg-neutral-700 dark:text-neutral-300" dir="auto">
              {content.imageLabel}
            </div>
          )}
        </div>

        {/* Right Column - Mission, Vision & Values */}
        <div className="space-y-6 lg:col-span-7 lg:col-start-6">
          <div className="space-y-4">
            {content.foundationItems.map((item) => (
              <div key={item.number} className="grid grid-cols-1 gap-2 border-b border-stroke pb-4 last:border-0 dark:border-strokedark">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-neutral-300 dark:text-neutral-600">{item.number}</span>
                  <h3 className="font-bold text-black dark:text-white" dir="auto">{item.titleFallback}</h3>
                </div>
                <p className="text-sm leading-relaxed text-body pl-8" dir="auto">{item.bodyFallback}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <span className="text-lg font-bold text-neutral-300 dark:text-neutral-600">03</span>
            <h3 className="font-bold text-black dark:text-white" dir="auto">
              {content.valuesTitle}
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {content.coreValues.map((value) => (
              <div key={value.titleKey} className="border-l-2 border-black pl-3 dark:border-white">
                <h4 className="text-sm font-bold text-black dark:text-white" dir="auto">{value.titleFallback}</h4>
                <p className="mt-1 text-xs leading-relaxed text-body" dir="auto">{value.bodyFallback}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
