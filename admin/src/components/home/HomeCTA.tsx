import type { ContentLang, HomeCtaText as HomeCtaTextData } from '../../../../shared/homeCta';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function HomeCTA({ content, lang = 'en' }: {
  content: HomeCtaTextData;
  lang?: ContentLang;
}) {
  return (
    <div className="rounded-xl bg-black p-6 text-center" lang={lang} style={fonts[lang]}>
      <h2 className="text-2xl font-bold leading-tight text-white">
        {content.title1}
        <br />
        <span className="text-neutral-500">{content.title2}</span>
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-neutral-400">{content.body}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black">
        {content.btn}
        <span aria-hidden className="text-[11px]">↗</span>
      </span>
    </div>
  );
}