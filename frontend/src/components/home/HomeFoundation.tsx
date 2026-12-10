import PlaceholderImage from '../PlaceholderImage';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import {
  homeFoundationDefaults,
  useHomeFoundationImage,
  useHomeFoundationOverrides,
  type ContentLang,
} from '../../lib/homeFoundation';

type HeaderField = 'eyebrow' | 'title1' | 'title2' | 'valuesTitle' | 'imageLabel';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function HomeFoundation() {
  const { t, lang } = useLanguage();
  // Admin edits are saved in `site_content`; fall back to the website translation.
  const overrides = useHomeFoundationOverrides(lang);
  const uploadedImage = useHomeFoundationImage();
  const defaults = homeFoundationDefaults[lang] ?? homeFoundationDefaults.en;
  // New uploads are shared by all languages; older per-language URLs still work.
  const imageSrc = uploadedImage ?? overrides.imageUrl ?? null;

  const text = (field: HeaderField, key: string) =>
    overrides[field] || t(key, defaults[field]);

  const foundationItems = defaults.foundationItems.map((item, index) => {
    const saved = overrides.foundationItems?.[index];
    return {
      ...item,
      titleFallback: saved?.titleFallback || t(item.titleKey, item.titleFallback),
      bodyFallback: saved?.bodyFallback || t(item.bodyKey, item.bodyFallback),
    };
  });

  const coreValues = defaults.coreValues.map((value, index) => {
    const saved = overrides.coreValues?.[index];
    return {
      ...value,
      titleFallback: saved?.titleFallback || t(value.titleKey, value.titleFallback),
      bodyFallback: saved?.bodyFallback || t(value.bodyKey, value.bodyFallback),
    };
  });

  return (
    <Section bg="neutral">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10" lang={lang} style={fonts[lang]}>
        <div className="lg:col-span-3 sticky-slide-left">
          <div className="eyebrow-row">
            <div className="eyebrow-rule" />
            <span className="eyebrow" dir="auto">
              {text('eyebrow', 'home.foundation.eyebrow')}
            </span>
          </div>

          <h2 className="font-display text-2xl font-bold leading-[1.05] tracking-tighter md:text-3xl lg:text-4xl" dir="auto">
            {text('title1', 'home.foundation.title1')}
            <br />
            <span className="text-neutral-400">{text('title2', 'home.foundation.title2')}</span>
          </h2>

          {imageSrc ? (
            <img
              src={imageSrc}
              alt={text('imageLabel', 'home.foundation.imageLabel')}
              className="media-frame mt-6 aspect-[16/15] w-full object-cover"
            />
          ) : (
            <PlaceholderImage
              label={text('imageLabel', 'home.foundation.imageLabel')}
              className="media-frame mt-6 aspect-[16/15] w-full"
            />
          )}
        </div>

        <div className="space-y-0 lg:col-span-9 lg:col-start-4">
          {foundationItems.map((item) => (
            <div
              key={item.number}
              className="grid grid-cols-1 gap-4 border-b border-neutral-200 py-6 md:py-8 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-3">
                <span className="font-display text-2xl font-bold text-neutral-300 md:text-3xl">
                  {item.number}
                </span>
                <h3 className="font-display mt-2 text-base font-bold md:text-lg" dir="auto">
                  {item.titleFallback}
                </h3>
              </div>
              <div className="lg:col-span-8 lg:col-start-5">
                <p className="text-sm font-light leading-relaxed text-neutral-700 md:text-base" dir="auto">
                  {item.bodyFallback}
                </p>
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 gap-4 py-6 md:py-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <span className="font-display text-2xl font-bold text-neutral-300 md:text-3xl">03</span>
              <h3 className="font-display mt-2 text-base font-bold md:text-lg" dir="auto">
                {text('valuesTitle', 'home.foundation.values.title')}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-8 lg:col-start-5">
              {coreValues.map((value) => (
                <div key={value.titleKey} className="border-l-2 border-black pl-4">
                  <h4 className="font-display mb-1 text-sm font-bold md:text-base" dir="auto">
                    {value.titleFallback}
                  </h4>
                  <p className="text-xs leading-relaxed text-neutral-600 md:text-sm" dir="auto">
                    {value.bodyFallback}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
