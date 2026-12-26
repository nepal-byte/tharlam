import type { ContentLang, ContactInfoAndFormText as ContactInfoAndFormData } from '../../../../shared/contactInfoForm';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function ContactInfoAndForm({ content, lang = 'en' }: {
  content: ContactInfoAndFormData;
  lang?: ContentLang;
}) {
  return (
    <div className="card card-muted p-5">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2" lang={lang} style={fonts[lang]}>
        
        {/* Info Side */}
        <div>
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-bodydark">
              {content.info.eyebrow}
            </span>
          </div>
          <h2 className="page-title mb-4">
            {content.info.title}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-black dark:text-white">{content.info.addressTitle}</h3>
              <p className="mt-1 text-xs text-body whitespace-pre-line">{content.info.addressBody}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-black dark:text-white">{content.info.phoneTitle}</h3>
              <p className="mt-1 text-xs text-body">{content.info.phoneBody}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-black dark:text-white">{content.info.emailTitle}</h3>
              <p className="mt-1 text-xs text-body whitespace-pre-line">{content.info.emailBody}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-black dark:text-white">{content.info.hoursTitle}</h3>
              <p className="mt-1 text-xs text-body whitespace-pre-line">{content.info.hoursBody}</p>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <div>
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-bodydark">
              {content.form.eyebrow}
            </span>
          </div>
          <h2 className="page-title mb-4">
            {content.form.title}
          </h2>

          <div className="space-y-3 rounded-xl bg-gray-50 p-4 dark:bg-graydark">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-semibold text-body">{content.form.labels.name}</label>
                <input type="text" placeholder={content.form.placeholders.name} className="mt-1 w-full rounded border border-border px-2 py-1 text-xs dark:border-graydark dark:bg-boxdark" disabled />
              </div>
              <div>
                <label className="text-[10px] font-semibold text-body">{content.form.labels.email}</label>
                <input type="email" placeholder={content.form.placeholders.email} className="mt-1 w-full rounded border border-border px-2 py-1 text-xs dark:border-graydark dark:bg-boxdark" disabled />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-semibold text-body">{content.form.labels.subject}</label>
              <select className="mt-1 w-full rounded border border-border px-2 py-1 text-xs dark:border-graydark dark:bg-boxdark" disabled>
                <option>{content.form.placeholders.subject}</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-semibold text-body">{content.form.labels.message}</label>
              <textarea placeholder={content.form.placeholders.message} rows={3} className="mt-1 w-full rounded border border-border px-2 py-1 text-xs dark:border-graydark dark:bg-boxdark" disabled />
            </div>
            <button className="mt-2 rounded-full bg-black px-4 py-1.5 text-xs font-semibold text-white dark:bg-neutral-700 pointer-events-none">
              {content.form.btnSubmit}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}