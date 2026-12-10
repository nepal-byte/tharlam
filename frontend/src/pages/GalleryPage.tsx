import { useState } from 'react';
import PlaceholderImage from '../components/PlaceholderImage';
import { useLanguage } from '../i18n';
import { useGalleryText, useGalleryImages } from '../lib/gallery';
import { CATEGORY_KEYS, GALLERY_ITEMS_CONFIG } from '../../../shared/gallery';

export default function GalleryPage() {
  const { lang } = useLanguage();
  const content = useGalleryText(lang);
  const images = useGalleryImages();
  const [activeCategory, setActiveCategory] = useState('all');

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  const filteredIndices = GALLERY_ITEMS_CONFIG.map((_, i) => i).filter((i) => {
    return activeCategory === 'all' || GALLERY_ITEMS_CONFIG[i].categoryKey === activeCategory;
  });

  return (
    <div lang={lang} style={fontStyle}>
      {/* Hero */}
      <section className="py-12 md:py-16 lg:py-20 bg-neutral-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="eyebrow-row">
                <div className="eyebrow-rule" />
                <span className="eyebrow">
                  {content.hero.eyebrow}
                </span>
              </div>
              
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter leading-[1.05] mb-6">
                {content.hero.title1}
                <br />
                <span className="text-neutral-400">
                  {content.hero.title2}
                </span>
              </h1>
              <p className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-xl">
                {content.hero.body}
              </p>
            </div>
            <div>
              <PlaceholderImage 
                label={content.hero.imageLabel} 
                className="media-frame aspect-[16/11] w-full" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 lg:mb-12">
            {CATEGORY_KEYS.map((catKey) => (
              <button
                key={catKey}
                onClick={() => setActiveCategory(catKey)}
                className={`chip ${activeCategory === catKey ? 'chip-active' : ''}`}
              >
                {content.categories[catKey]}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {filteredIndices.map((index) => {
              const config = GALLERY_ITEMS_CONFIG[index];
              const image = images[index];
              const itemName = content.items[index];
              const catName = content.categories[config.categoryKey];

              return (
                <div
                  key={index}
                  className={`group card card-hover relative overflow-hidden ${
                    config.size === 'large' ? 'sm:col-span-2 sm:row-span-2' : ''
                  }`}
                >
                  {image ? (
                    <img src={image} alt={itemName} className="w-full aspect-square object-cover" />
                  ) : (
                    <PlaceholderImage label={itemName} className="w-full aspect-square" />
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-end">
                    <div className="p-4 lg:p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-white font-medium text-sm md:text-base">
                        {itemName}
                      </p>
                      <p className="text-white/70 text-xs mt-1">
                        {catName}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredIndices.length === 0 && (
            <div className="text-center py-16 text-neutral-400">
              <p className="text-base md:text-lg">
                No photos in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}