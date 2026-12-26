import type { ContentLang, DonateWhyText as DonateWhyData } from '../../../../shared/donateWhy';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function DonateWhy({ content, lang = 'en' }: {
  content: DonateWhyData;
  lang?: ContentLang;
}) {
  return (
    <div className="card card-muted p-5">
      <div lang={lang} style={fonts[lang]}>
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

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.cards.map((card, index) => (
            <div key={index} className="border-l-2 border-black pl-3 dark:border-white">
              <h3 className="text-sm font-bold text-black dark:text-white">{card.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-body">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}