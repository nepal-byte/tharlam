import { useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import ContactInfoAndForm from '../contact/ContactInfoAndForm';
import {
  CONTACT_INFO_LANGUAGES,
  type ContentLang,
  type ContactInfoAndFormText,
} from '../../../../shared/contactInfoForm';
import { useSingletonText, saveSingletonText, resetSingletonText } from '../../lib/contentDb';
import { contactInfoAndFormDefaults } from '../../../../shared/contactInfoForm';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function ContactInfoAndFormEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [activeTab, setActiveTab] = useState<'info' | 'form'>('info');
  
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, ContactInfoAndFormText>>>({});
  const [message, setMessage] = useState('');
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('contact_info_form', lang, contactInfoAndFormDefaults);

  const current = drafts[lang] ?? stored;
  const language = CONTACT_INFO_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: ContactInfoAndFormText) => {
    setDrafts((all) => ({ ...all, [lang]: next }));
    setMessage('');
  };

  // Update Info fields
  const setInfoField = (key: string, value: string) => {
    update({ ...current, info: { ...current.info, [key]: value } });
  };

  // Update Form top-level fields
  const setFormTopField = (key: string, value: string) => {
    update({ ...current, form: { ...current.form, [key]: value } });
  };

  // Update Form nested fields (labels, placeholders, subjects)
  const setFormNestedField = (section: 'labels' | 'placeholders' | 'subjects', key: string, value: string) => {
    update({
      ...current,
      form: {
        ...current.form,
        [section]: { ...current.form[section], [key]: value }
      }
    });
  };

  const clearDraft = () =>
    setDrafts((all) => {
      const next = { ...all };
      delete next[lang];
      return next;
    });

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    let saved = false;
    try {
      await saveSingletonText('contact_info_form', lang, current);
      saved = true;
    } catch {
      saved = false;
    }
    clearDraft();
    if (saved) reloadText();
    setMessage(saved
      ? `Saved the ${language.label} text.`
      : 'Could not save — please try again.');
  };

  const handleReset = async () => {
    let reset = false;
    try {
      await resetSingletonText('contact_info_form', lang, contactInfoAndFormDefaults);
      reset = true;
    } catch {
      reset = false;
    }
    clearDraft();
    if (reset) reloadText();
    setMessage(reset
      ? `Reset ${language.label} to the website default.`
      : 'Could not reset — please try again.');
  };

  const textClass = 'w-full text-sm';
  const labelClass = 'field-label';

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="text-base font-semibold text-black dark:text-white">Contact Info & Form</h2>
            <p className="text-sm text-body mt-0.5">Edit the contact information and message form</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {CONTACT_INFO_LANGUAGES.map((item) => {
              const active = item.id === lang;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchLanguage(item.id)}
                  className={`flex min-w-[130px] flex-col items-start gap-0.5 rounded-lg px-4 py-2.5 text-left transition-colors ${
                    active
                      ? 'bg-brand text-white shadow-sm'
                      : 'text-body hover:bg-gray dark:hover:bg-boxdark-2'
                  }`}
                >
                  <span className="text-sm font-semibold" dir="auto">{item.native}</span>
                  <span className="text-[11px] opacity-70">{item.label}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-body">
            Text is saved separately for each language.
            {isDirty && <span className="ml-1 font-medium text-amber-600 dark:text-amber-400">• Unsaved changes</span>}
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="card">
        <div className="card-header">
          <div>
            <h3 className="text-base font-semibold text-black dark:text-white" dir="auto">
              Editing: {language.native}
            </h3>
            <p className="text-sm text-body mt-0.5">{language.label} version of the section</p>
          </div>
          <span className={`badge ${
            isDirty
              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
              : hasOverride
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
          }`}>
            {isDirty ? 'UNSAVED' : hasOverride ? 'CUSTOM TEXT' : 'DEFAULT TEXT'}
          </span>
        </div>

        <div className="flex border-b border-border px-5 dark:border-graydark">
          {['info', 'form'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-body hover:text-black dark:hover:text-white'
              }`}
            >
              {tab === 'info' ? 'Contact Info' : 'Message Form'}
            </button>
          ))}
        </div>

        <div className="p-5">
          {activeTab === 'info' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>Section Eyebrow</label>
                <input lang={lang} dir="auto" type="text" value={current.info.eyebrow} onChange={(e) => setInfoField('eyebrow', e.target.value)} style={fonts[lang]} className={textClass} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Section Title</label>
                <input lang={lang} dir="auto" type="text" value={current.info.title} onChange={(e) => setInfoField('title', e.target.value)} style={fonts[lang]} className={textClass} />
              </div>

              <div>
                <label className={labelClass}>Address Title</label>
                <input lang={lang} dir="auto" type="text" value={current.info.addressTitle} onChange={(e) => setInfoField('addressTitle', e.target.value)} style={fonts[lang]} className={textClass} />
              </div>
              <div>
                <label className={labelClass}>Address Body</label>
                <textarea lang={lang} dir="auto" rows={2} value={current.info.addressBody} onChange={(e) => setInfoField('addressBody', e.target.value)} style={fonts[lang]} className="w-full resize-y text-sm" />
              </div>

              <div>
                <label className={labelClass}>Phone Title</label>
                <input lang={lang} dir="auto" type="text" value={current.info.phoneTitle} onChange={(e) => setInfoField('phoneTitle', e.target.value)} style={fonts[lang]} className={textClass} />
              </div>
              <div>
                <label className={labelClass}>Phone Body</label>
                <input lang={lang} dir="auto" type="text" value={current.info.phoneBody} onChange={(e) => setInfoField('phoneBody', e.target.value)} style={fonts[lang]} className={textClass} />
              </div>

              <div>
                <label className={labelClass}>Email Title</label>
                <input lang={lang} dir="auto" type="text" value={current.info.emailTitle} onChange={(e) => setInfoField('emailTitle', e.target.value)} style={fonts[lang]} className={textClass} />
              </div>
              <div>
                <label className={labelClass}>Email Body</label>
                <textarea lang={lang} dir="auto" rows={2} value={current.info.emailBody} onChange={(e) => setInfoField('emailBody', e.target.value)} style={fonts[lang]} className="w-full resize-y text-sm" />
              </div>

              <div>
                <label className={labelClass}>Hours Title</label>
                <input lang={lang} dir="auto" type="text" value={current.info.hoursTitle} onChange={(e) => setInfoField('hoursTitle', e.target.value)} style={fonts[lang]} className={textClass} />
              </div>
              <div>
                <label className={labelClass}>Hours Body</label>
                <textarea lang={lang} dir="auto" rows={2} value={current.info.hoursBody} onChange={(e) => setInfoField('hoursBody', e.target.value)} style={fonts[lang]} className="w-full resize-y text-sm" />
              </div>
            </div>
          )}

          {activeTab === 'form' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Form Eyebrow</label>
                  <input lang={lang} dir="auto" type="text" value={current.form.eyebrow} onChange={(e) => setFormTopField('eyebrow', e.target.value)} style={fonts[lang]} className={textClass} />
                </div>
                <div>
                  <label className={labelClass}>Form Title</label>
                  <input lang={lang} dir="auto" type="text" value={current.form.title} onChange={(e) => setFormTopField('title', e.target.value)} style={fonts[lang]} className={textClass} />
                </div>
                <div>
                  <label className={labelClass}>Success Title</label>
                  <input lang={lang} dir="auto" type="text" value={current.form.successTitle} onChange={(e) => setFormTopField('successTitle', e.target.value)} style={fonts[lang]} className={textClass} />
                </div>
                <div>
                  <label className={labelClass}>Submit Button</label>
                  <input lang={lang} dir="auto" type="text" value={current.form.btnSubmit} onChange={(e) => setFormTopField('btnSubmit', e.target.value)} style={fonts[lang]} className={textClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Success Body</label>
                  <textarea lang={lang} dir="auto" rows={2} value={current.form.successBody} onChange={(e) => setFormTopField('successBody', e.target.value)} style={fonts[lang]} className="w-full resize-y text-sm" />
                </div>
              </div>

              <div className="subcard p-4 dark:border-graydark">
                <h4 className="mb-3 text-sm font-semibold text-black dark:text-white">Form Labels & Placeholders</h4>
                <div className="space-y-4">
                  {['name', 'email', 'subject', 'message'].map((key) => (
                    <div key={key} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelClass}>{key.charAt(0).toUpperCase() + key.slice(1)} Label</label>
                        <input lang={lang} dir="auto" type="text" value={(current.form.labels as any)[key]} onChange={(e) => setFormNestedField('labels', key, e.target.value)} style={fonts[lang]} className={textClass} />
                      </div>
                      <div>
                        <label className={labelClass}>{key.charAt(0).toUpperCase() + key.slice(1)} Placeholder</label>
                        <input lang={lang} dir="auto" type="text" value={(current.form.placeholders as any)[key]} onChange={(e) => setFormNestedField('placeholders', key, e.target.value)} style={fonts[lang]} className={textClass} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="subcard p-4 dark:border-graydark">
                <h4 className="mb-3 text-sm font-semibold text-black dark:text-white">Subject Options</h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {Object.keys(current.form.subjects).map((key) => (
                    <div key={key}>
                      <label className={labelClass}>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
                      <input lang={lang} dir="auto" type="text" value={current.form.subjects[key]} onChange={(e) => setFormNestedField('subjects', key, e.target.value)} style={fonts[lang]} className={textClass} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="card-footer">
          <div className="flex items-center gap-2 text-sm text-body">
            {message && (
              <>
                <Check size={15} className="text-emerald-500" strokeWidth={2} />
                <span>{message}</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={handleReset} className="btn btn-secondary">
              <RotateCcw size={15} strokeWidth={1.75} /> RESET {language.label.toUpperCase()}
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} strokeWidth={1.75} /> SAVE {language.label.toUpperCase()}
            </button>
          </div>
        </div>
      </form>

      <section className="card">
        <div className="card-header">
          <h3 className="text-base font-semibold text-black dark:text-white" dir="auto">
            Live Preview — {language.native}
          </h3>
          <span className="badge bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">Preview</span>
        </div>
        <div className="p-5">
          <ContactInfoAndForm content={current} lang={lang} />
        </div>
      </section>
    </div>
  );
}