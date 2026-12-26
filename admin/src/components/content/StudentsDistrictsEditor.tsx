import { useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import StudentsDistricts from '../districts/DistrictsAccordion';
import {
  STUDENTS_DISTRICTS_LANGUAGES,
  type ContentLang,
  type StudentsDistrictsText,
} from '../../../../shared/studentsDistricts';
import { useSingletonText, saveSingletonText, resetSingletonText } from '../../lib/contentDb';
import { studentsDistrictsDefaults } from '../../../../shared/studentsDistricts';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function StudentsDistrictsEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [activeDistrict, setActiveDistrict] = useState(0); // 0 to 24
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, StudentsDistrictsText>>>({});
  const [message, setMessage] = useState('');
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('students_districts', lang, studentsDistrictsDefaults);

  const current = drafts[lang] ?? stored;
  const language = STUDENTS_DISTRICTS_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: StudentsDistrictsText) => {
    setDrafts((all) => ({ ...all, [lang]: next }));
    setMessage('');
  };

  const setTitle = (value: string) => update({ ...current, title: value });

  const setItemField = (index: number, key: 'name' | 'content', value: string) =>
    update({
      ...current,
      items: current.items.map((item, i) => (i === index ? { ...item, [key]: value } : item)),
    });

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
      await saveSingletonText('students_districts', lang, current);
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
      await resetSingletonText('students_districts', lang, studentsDistrictsDefaults);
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

  const activeItem = current.items[activeDistrict];

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="text-base font-semibold text-black dark:text-white">Students: Districts</h2>
            <p className="text-sm text-body mt-0.5">Edit the 25 district stories</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {STUDENTS_DISTRICTS_LANGUAGES.map((item) => {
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

        <div className="border-b border-border p-5 dark:border-graydark">
          <label className={labelClass} htmlFor="districts-title">Section Title</label>
          <input
            id="districts-title"
            lang={lang}
            dir="auto"
            type="text"
            value={current.title}
            onChange={(event) => setTitle(event.target.value)}
            style={fonts[lang]}
            className={textClass}
          />
        </div>

        <div className="border-b border-border bg-gray/10 p-5 dark:border-graydark dark:bg-boxdark-2/50">
          <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6 pb-2" role="tablist">
            {current.items.map((item, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={activeDistrict === index}
                onClick={() => setActiveDistrict(index)}
                className={`flex min-w-[120px] flex-col items-start gap-1 rounded-lg px-3 py-2 text-left transition-colors border ${
                  activeDistrict === index
                    ? 'bg-brand text-white border-brand shadow-sm'
                    : 'bg-white text-body border-border hover:bg-gray dark:bg-boxdark dark:border-graydark dark:hover:bg-graydark'
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">District {index + 1}</span>
                <span className="text-sm font-semibold truncate w-full">{item.name}</span>
              </button>
            ))}
          </div>

          <div className="space-y-6">
            <div>
              <label className={labelClass} htmlFor={`district-${activeDistrict}-name`}>District Name</label>
              <input
                id={`district-${activeDistrict}-name`}
                lang={lang}
                dir="auto"
                type="text"
                value={activeItem.name}
                onChange={(event) => setItemField(activeDistrict, 'name', event.target.value)}
                style={fonts[lang]}
                className={textClass}
              />
            </div>

            <div>
              <label className={labelClass} htmlFor={`district-${activeDistrict}-content`}>Content (Separate paragraphs with double line breaks)</label>
              <textarea
                id={`district-${activeDistrict}-content`}
                lang={lang}
                dir="auto"
                rows={6}
                value={activeItem.content}
                onChange={(event) => setItemField(activeDistrict, 'content', event.target.value)}
                style={fonts[lang]}
                className="w-full resize-y text-sm"
              />
            </div>
          </div>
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
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-secondary"
            >
              <RotateCcw size={15} strokeWidth={1.75} />
              RESET {language.label.toUpperCase()}
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              <Save size={16} strokeWidth={1.75} />
              SAVE {language.label.toUpperCase()}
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
          <StudentsDistricts content={current} lang={lang} />
        </div>
      </section>
    </div>
  );
}