import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import type { ContentLang, AdmissionFormText as AdmissionFormData } from '../../../../shared/admissionForm';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function AdmissionForm({ content, lang = 'en' }: {
  content: AdmissionFormData;
  lang?: ContentLang;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="card card-muted p-5">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12" lang={lang} style={fonts[lang]}>
        
        {/* Form Side */}
        <div className="lg:col-span-8">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-bodydark">
              {content.eyebrow}
            </span>
          </div>
          <h2 className="page-title mb-6">
            {content.title}
          </h2>

          <div className="space-y-4 rounded-xl bg-gray-50 p-4 dark:bg-graydark">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-body">{content.formLabels.studentName}</label>
                <input type="text" placeholder={content.formPlaceholders.studentName} className="mt-1 w-full rounded border border-border px-2 py-1 text-sm dark:border-graydark dark:bg-boxdark" disabled />
              </div>
              <div>
                <label className="text-xs font-semibold text-body">{content.formLabels.age}</label>
                <input type="number" placeholder={content.formPlaceholders.age} className="mt-1 w-full rounded border border-border px-2 py-1 text-sm dark:border-graydark dark:bg-boxdark" disabled />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-body">{content.formLabels.grade}</label>
                <select className="mt-1 w-full rounded border border-border px-2 py-1 text-sm dark:border-graydark dark:bg-boxdark" disabled>
                  <option>{content.formPlaceholders.grade}</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-body">{content.formLabels.parentName}</label>
                <input type="text" placeholder={content.formPlaceholders.parentName} className="mt-1 w-full rounded border border-border px-2 py-1 text-sm dark:border-graydark dark:bg-boxdark" disabled />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-body">{content.formLabels.email}</label>
                <input type="email" placeholder={content.formPlaceholders.email} className="mt-1 w-full rounded border border-border px-2 py-1 text-sm dark:border-graydark dark:bg-boxdark" disabled />
              </div>
              <div>
                <label className="text-xs font-semibold text-body">{content.formLabels.phone}</label>
                <input type="tel" placeholder={content.formPlaceholders.phone} className="mt-1 w-full rounded border border-border px-2 py-1 text-sm dark:border-graydark dark:bg-boxdark" disabled />
              </div>
            </div>
            <button className="mt-2 rounded-full bg-black px-6 py-2 text-sm font-semibold text-white dark:bg-neutral-700 pointer-events-none">
              {content.btnSubmit}
            </button>
          </div>
        </div>

        {/* FAQ Side */}
        <div className="lg:col-span-4">
          <h3 className="text-lg font-bold text-black dark:text-white mb-4">{content.faqTitle}</h3>
          <div className="space-y-2">
            {content.faqItems.map((item, index) => (
              <div key={index} className="border-t border-border pt-2 dark:border-graydark">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-start justify-between gap-2 text-left"
                >
                  <span className="text-sm font-semibold text-black dark:text-white">{item.q}</span>
                  {openFaq === index ? <Minus size={14} /> : <Plus size={14} />}
                </button>
                {openFaq === index && (
                  <p className="mt-1 text-xs leading-relaxed text-body">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}