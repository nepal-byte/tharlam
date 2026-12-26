import type { ContentLang, ProgramsGradeLevelsText as ProgramsGradeLevelsData } from '../../../../shared/programsGradeLevels';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function ProgramsGradeLevels({ content, lang = 'en' }: {
  content: ProgramsGradeLevelsData;
  lang?: ContentLang;
}) {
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
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {content.levels.map((level, index) => (
            <div key={index} className="subcard p-4 dark:border-graydark">
              <h3 className="text-lg font-bold text-black dark:text-white">{level.title}</h3>
              <p className="mb-3 text-xs text-bodydark">{level.range}</p>
              <div className="space-y-2">
                {level.bullets.map((bullet, i) => (
                  <div key={i} className="border-l-2 border-black pl-2 dark:border-white">
                    <p className="text-xs leading-relaxed text-body">{bullet}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}