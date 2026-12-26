import type { ContentLang, AboutRootsText as AboutRootsTextData } from '../../../../shared/aboutRoots';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function AboutRoots({ content, lang = 'en' }: {
  content: AboutRootsTextData;
  lang?: ContentLang;
}) {
  return (
    <div className="card card-muted p-5">
      <div lang={lang} style={fonts[lang]} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column */}
        <div className="lg:col-span-5">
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
          <div className="mt-4 flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-neutral-200 px-3 text-center text-xs text-neutral-500 dark:bg-neutral-700 dark:text-neutral-300">
            {content.imageLabel}
          </div>
          <p className="mt-2 text-center text-[10px] text-bodydark">{content.imageCaption}</p>
        </div>

        {/* Right Column */}
        <div className="space-y-6 lg:col-span-7">
          {content.milestones.map((milestone, index) => (
            <div key={index} className="border-b border-border pb-4 last:border-0 dark:border-graydark">
              <span className="text-3xl font-bold text-neutral-200 dark:text-neutral-700">
                {milestone.year}
              </span>
              <h3 className="mt-1 text-lg font-bold text-black dark:text-white">{milestone.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{milestone.p1}</p>
              <p className="mt-2 text-sm leading-relaxed text-body">{milestone.p2}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}