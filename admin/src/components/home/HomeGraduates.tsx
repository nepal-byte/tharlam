import type { ContentLang, HomeGraduatesText } from '../../../../shared/homeGraduates';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function HomeGraduates({ content, lang = 'en' }: {
  content: HomeGraduatesText;
  lang?: ContentLang;
}) {
  const stats = [
    { id: 'total', value: content.stat1Value, label: content.stat1Label },
    { id: 'senior', value: content.stat2Value, label: content.stat2Label },
  ];

  return (
    <div className="card card-muted p-5">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12" lang={lang} style={fonts[lang]}>
        {/* Left — eyebrow, heading, intro */}
        <div className="lg:col-span-3">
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
          <p className="text-sm leading-relaxed text-body">{content.intro}</p>
        </div>

        {/* Right — stats + quote */}
        <div className="space-y-6 lg:col-span-9 lg:col-start-4">
          <div className="grid grid-cols-2 gap-px overflow-hidden subcard bg-neutral-200 dark:border-graydark dark:bg-graydark">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="flex min-h-[110px] flex-col justify-between bg-white p-5 dark:bg-boxdark"
              >
                <span className="text-3xl font-bold tracking-tight text-black dark:text-white">
                  {stat.value}
                </span>
                <span className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-bodydark">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="border-l-2 border-black pl-5 dark:border-white">
            <span className="text-2xl font-bold leading-none text-neutral-300 dark:text-neutral-600">“</span>
            <blockquote className="mt-1 text-lg font-bold leading-snug text-black dark:text-white">
              {content.quote}
            </blockquote>
            <p className="mt-3 text-xs uppercase tracking-widest text-bodydark">
              {content.quoteAttribution}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}