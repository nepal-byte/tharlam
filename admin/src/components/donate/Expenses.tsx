import type { ContentLang, ExpensesText as ExpensesData } from '../../../../shared/expenses';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function Expenses({ content, lang = 'en' }: {
  content: ExpensesData;
  lang?: ContentLang;
}) {
  return (
    <div className="card card-muted p-5">
      <div lang={lang} style={fonts[lang]} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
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
          <p className="mt-2 text-xs leading-relaxed text-body">{content.intro}</p>
        </div>

        <div className="space-y-4 lg:col-span-8">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {content.stats.map((stat, i) => (
              <div key={i} className="rounded-lg bg-gray p-3 dark:bg-graydark">
                <p className="text-sm font-bold text-black dark:text-white">{stat.value}</p>
                <p className="mt-1 text-[9px] font-semibold uppercase text-bodydark">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="border-l-2 border-black pl-3 dark:border-white">
            <h4 className="text-sm font-bold text-black dark:text-white">{content.coveredTitle}</h4>
            <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
              {content.coveredItems.map((item, i) => (
                <li key={i} className="flex gap-1 text-xs text-body">
                  <span>—</span> <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}