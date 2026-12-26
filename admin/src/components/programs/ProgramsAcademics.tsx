import type { ContentLang, ProgramsAcademicsText as ProgramsAcademicsData } from '../../../../shared/programsAcademics';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function ProgramsAcademics({ content, lang = 'en', image = null }: {
  content: ProgramsAcademicsData;
  lang?: ContentLang;
  image?: string | null;
}) {
  return (
    <div className="card card-muted p-5">
      <div lang={lang} style={fonts[lang]} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-bodydark">
              {content.eyebrow}
            </span>
          </div>
          <h2 className="text-xl font-bold leading-tight text-black dark:text-white">
            {content.title1}
            <br />
            <span className="text-neutral-400">{content.title2}</span>
          </h2>
          <div className="mt-4">
            {image ? (
              <img src={image} alt={content.imageLabel} className="aspect-[16/11] w-full rounded-xl object-cover" />
            ) : (
              <div className="flex aspect-[16/11] w-full items-center justify-center rounded-xl bg-neutral-200 px-3 text-center text-xs text-neutral-500 dark:bg-neutral-700 dark:text-neutral-300">
                {content.imageLabel}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div>
            <h3 className="text-base font-bold text-black dark:text-white">{content.alignmentTitle}</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">{content.alignmentBody}</p>
          </div>
          <div>
            <h3 className="text-base font-bold text-black dark:text-white">{content.subjectsTitle}</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">{content.subjectsIntro}</p>
            <ul className="mt-2 space-y-1">
              {content.subjectsItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-body">
                  <span className="mt-1 text-black dark:text-white">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-base font-bold text-black dark:text-white">{content.teachingTitle}</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">{content.teachingBody}</p>
          </div>
        </div>
      </div>
    </div>
  );
}