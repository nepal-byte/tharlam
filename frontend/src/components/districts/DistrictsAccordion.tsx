import { useState } from 'react';
import PlaceholderImage from '../PlaceholderImage';
import Section from '../Section';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { useStudentsDistrictsText, useStudentsDistrictImages } from '../../lib/studentsDistricts';
import type { DistrictItem } from '../../../../shared/studentsDistricts';

function ImageCarousel({ images, districtName }: { images: (string | null)[]; districtName: string }) {
  const { t } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);

  const currentImage = images[currentImageIndex];

  if (images.length <= 1) {
    return (
      <div className="media-frame aspect-[4/3] w-full">
        {currentImage ? (
          <img src={currentImage} alt={`${districtName} - Image 1`} className="w-full h-full object-cover" />
        ) : (
          <PlaceholderImage label={`${districtName} - Image 1`} className="w-full h-full" />
        )}
      </div>
    );
  }

  return (
    <div className="relative media-frame aspect-[4/3] w-full group">
      {currentImage ? (
        <img src={currentImage} alt={`${districtName} - Image ${currentImageIndex + 1}`} className="w-full h-full object-cover" />
      ) : (
        <PlaceholderImage label={`${districtName} - Image ${currentImageIndex + 1}`} className="w-full h-full" />
      )}
      
      <button
        onClick={prevImage}
        className="icon-btn absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 opacity-100 shadow-lg lg:opacity-0 lg:group-hover:opacity-100"
        aria-label={t('students.districts.prevImage', 'Previous image')}
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={nextImage}
        className="icon-btn absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 opacity-100 shadow-lg lg:opacity-0 lg:group-hover:opacity-100"
        aria-label={t('students.districts.nextImage', 'Next image')}
      >
        <ChevronRight size={20} />
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
        {currentImageIndex + 1} / {images.length}
      </div>
    </div>
  );
}

export default function DistrictsAccordion() {
  const { t, lang } = useLanguage();
  const [openDistrict, setOpenDistrict] = useState<number | null>(null);
  const content = useStudentsDistrictsText(lang);

  const toggleDistrict = (id: number) => {
    setOpenDistrict(openDistrict === id ? null : id);
  };

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section>
      <div lang={lang} style={fontStyle}>
        <div className="eyebrow-row">
          <div className="eyebrow-rule" />
          <span className="eyebrow">
            {t('nav.ourStudents', 'Our Students')}
          </span>
        </div>

        <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05] mb-8 lg:mb-12">
          {content.title}
        </h2>

        <div className="space-y-3 lg:space-y-4">
          {content.items.map((district, index) => {
            // We use index for id, starting at 1 for display
            const displayId = index + 1;
            const isOpen = openDistrict === displayId;
            
            return (
              <div key={displayId} className="card overflow-hidden">
                <button
                  onClick={() => toggleDistrict(displayId)}
                  className="w-full flex items-center justify-between gap-3 p-4 md:p-5 bg-white hover:bg-neutral-50 transition-colors text-left"
                >
                  <div className="flex items-center gap-3 md:gap-4">
                    <span className="font-display text-base md:text-lg font-bold text-neutral-300">
                      {String(displayId).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-sm md:text-base font-bold">{district.name}</h3>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 transform transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <DistrictContent
                    district={district}
                    districtIndex={index}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function DistrictContent({ district, districtIndex }: { district: DistrictItem, districtIndex: number }) {
  const images = useStudentsDistrictImages(districtIndex);
  
  return (
    <div className="p-4 md:p-6 bg-neutral-50 border-t border-neutral-200">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="order-2 lg:order-1">
          <div className="max-w-none">
            {district.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-neutral-600 text-sm md:text-base leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <ImageCarousel
            images={images}
            districtName={district.name}
          />
        </div>
      </div>
    </div>
  );
}