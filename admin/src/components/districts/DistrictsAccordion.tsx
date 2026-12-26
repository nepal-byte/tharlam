import { useState } from 'react';
import type { ContentLang, StudentsDistrictsText as StudentsDistrictsData } from '../../../../shared/studentsDistricts';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function StudentsDistricts({ content, lang = 'en' }: {
  content: StudentsDistrictsData;
  lang?: ContentLang;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="card card-muted p-5">
      <div lang={lang} style={fonts[lang]}>
        <h2 className="text-xl font-bold text-black dark:text-white mb-6">
          {content.title}
        </h2>

        <div className="space-y-3">
          {content.items.map((item, index) => (
            <div key={index} className="border border-border rounded-lg overflow-hidden dark:border-graydark">
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-3 bg-gray hover:bg-gray-200 dark:bg-boxdark dark:hover:bg-graydark text-left transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-neutral-400">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-sm font-semibold text-black dark:text-white">{item.name}</span>
                </div>
                <span className="text-xs text-body">{openIndex === index ? 'Close' : 'Open'}</span>
              </button>
              
              {openIndex === index && (
                <div className="p-4 border-t border-border dark:border-graydark bg-white dark:bg-boxdark-2">
                  <p className="text-sm text-body whitespace-pre-wrap">{item.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}