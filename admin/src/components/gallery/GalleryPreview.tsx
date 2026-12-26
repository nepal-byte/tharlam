import type { ContentLang, GalleryText as GalleryData } from '../../../../shared/gallery';
import { GALLERY_ITEMS_CONFIG, CATEGORY_KEYS } from '../../../../shared/gallery';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function GalleryPreview({ content, lang = 'en', images = [] }: {
  content: GalleryData;
  lang?: ContentLang;
  images?: (string | null)[];
}) {
  return (
    <div className="card card-muted p-5">
      <div lang={lang} style={fonts[lang]}>
        
        {/* Hero Preview */}
        <div className="mb-6 border-b border-border pb-6 dark:border-graydark">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-bodydark">
              {content.hero.eyebrow}
            </span>
          </div>
          <h2 className="text-xl font-bold leading-tight text-black dark:text-white">
            {content.hero.title1}
            <br />
            <span className="text-neutral-400">{content.hero.title2}</span>
          </h2>
          <p className="mt-2 text-sm text-body">{content.hero.body}</p>
        </div>

        {/* Filter Categories Preview */}
        <div className="mb-4 flex flex-wrap gap-2">
          {CATEGORY_KEYS.map((key) => (
            <span key={key} className="rounded-full bg-gray-100 px-3 py-1 text-[10px] font-semibold text-neutral-600 dark:bg-gray-800 dark:text-neutral-300">
              {content.categories[key]}
            </span>
          ))}
        </div>

        {/* Grid Preview (First 8 items) */}
        <div className="grid grid-cols-4 gap-2">
          {GALLERY_ITEMS_CONFIG.slice(0, 8).map((_, index) => (
            <div key={index} className="relative overflow-hidden rounded-lg bg-neutral-200 aspect-square dark:bg-neutral-700">
              {images[index] ? (
                <img src={images[index]!} alt={content.items[index]} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center p-2 text-center text-[8px] text-neutral-500 dark:text-neutral-400">
                  {content.items[index]}
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-[10px] text-body">...and 16 more items.</p>

      </div>
    </div>
  );
}