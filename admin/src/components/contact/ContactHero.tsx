import type { ContentLang, ContactHeroText as ContactHeroData } from '../../../../shared/contactHero';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function ContactHero({ content, lang = 'en' }: {
  content: ContactHeroData;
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
        <h1 className="text-3xl font-bold leading-tight text-black dark:text-white">
          {content.title1}
          <br />
          <span className="text-neutral-400">{content.title2}</span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-body">{content.body}</p>
      </div>
    </div>
  );
}