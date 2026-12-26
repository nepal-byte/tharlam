import { useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import Expenses from '../donate/Expenses'; // <-- This imports the file above
import {
  EXPENSES_LANGUAGES,
  type ContentLang,
  type ExpensesText,
} from '../../../../shared/expenses';
import { useSingletonText, saveSingletonText, resetSingletonText } from '../../lib/contentDb';
import { expensesDefaults } from '../../../../shared/expenses';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

type HeadingKey = 'eyebrow' | 'title1' | 'title2' | 'intro' | 'coveredTitle';

export default function ExpensesEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, ExpensesText>>>({});
  const [message, setMessage] = useState('');
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('expenses', lang, expensesDefaults);

  const current = drafts[lang] ?? stored;
  const language = EXPENSES_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: ExpensesText) => {
    setDrafts((all) => ({ ...all, [lang]: next }));
    setMessage('');
  };

  const setHeading = (key: HeadingKey, value: string) => update({ ...current, [key]: value });

  const setStat = (index: number, key: 'value' | 'label', value: string) =>
    update({
      ...current,
      stats: current.stats.map((stat, i) => (i === index ? { ...stat, [key]: value } : stat)),
    });

  const setCoveredItem = (index: number, value: string) =>
    update({
      ...current,
      coveredItems: current.coveredItems.map((item, i) => (i === index ? value : item)),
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
      await saveSingletonText('expenses', lang, current);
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
      await resetSingletonText('expenses', lang, expensesDefaults);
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
            <h2 className="text-base font-semibold text-black dark:text-white">Financial Transparency</h2>
            <p className="text-sm text-body mt-0.5">Edit the expenses stats and covered list</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {EXPENSES_LANGUAGES.map((item) => {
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

        <div className="grid grid-cols-1 gap-4 border-b border-border p-5 dark:border-graydark sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="exp-eyebrow">Eyebrow</label>
            <input
              id="exp-eyebrow"
              lang={lang}
              dir="auto"
              type="text"
              value={current.eyebrow}
              onChange={(event) => setHeading('eyebrow', event.target.value)}
              style={fonts[lang]}
              className={textClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="exp-title1">Title (first line)</label>
            <input
              id="exp-title1"
              lang={lang}
              dir="auto"
              type="text"
              value={current.title1}
              onChange={(event) => setHeading('title1', event.target.value)}
              style={fonts[lang]}
              className={textClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="exp-title2">Title (second line)</label>
            <input
              id="exp-title2"
              lang={lang}
              dir="auto"
              type="text"
              value={current.title2}
              onChange={(event) => setHeading('title2', event.target.value)}
              style={fonts[lang]}
              className={textClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="exp-intro">Intro Paragraph</label>
            <textarea
              id="exp-intro"
              lang={lang}
              dir="auto"
              rows={3}
              value={current.intro}
              onChange={(event) => setHeading('intro', event.target.value)}
              style={fonts[lang]}
              className="w-full resize-y text-sm"
            />
          </div>
        </div>

        <div className="border-b border-border p-5 dark:border-graydark">
          <h4 className="mb-3 text-sm font-semibold text-black dark:text-white">Stats Grid</h4>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {current.stats.map((stat, index) => (
              <div key={index} className="subcard p-4 dark:border-graydark">
                <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-body">Stat {index + 1}</h5>
                <div className="space-y-3">
                  <div>
                    <label className={labelClass} htmlFor={`stat-${index}-value`}>Value</label>
                    <input
                      id={`stat-${index}-value`}
                      lang={lang}
                      dir="auto"
                      type="text"
                      value={stat.value}
                      onChange={(event) => setStat(index, 'value', event.target.value)}
                      style={fonts[lang]}
                      className={textClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`stat-${index}-label`}>Label</label>
                    <input
                      id={`stat-${index}-label`}
                      lang={lang}
                      dir="auto"
                      type="text"
                      value={stat.label}
                      onChange={(event) => setStat(index, 'label', event.target.value)}
                      style={fonts[lang]}
                      className={textClass}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5 p-5">
          <section className="subcard dark:border-graydark">
            <div className="border-b border-border px-4 py-3 dark:border-graydark">
              <h4 className="text-sm font-semibold text-black dark:text-white">Covered List</h4>
            </div>
            <div className="space-y-4 p-4">
              <div>
                <label className={labelClass} htmlFor="exp-covered-title">Title</label>
                <input
                  id="exp-covered-title"
                  lang={lang}
                  dir="auto"
                  type="text"
                  value={current.coveredTitle}
                  onChange={(event) => setHeading('coveredTitle', event.target.value)}
                  style={fonts[lang]}
                  className={textClass}
                />
              </div>
              <div className="space-y-2">
                <label className={labelClass}>List Items</label>
                {current.coveredItems.map((item, index) => (
                  <input
                    key={index}
                    lang={lang}
                    dir="auto"
                    type="text"
                    value={item}
                    onChange={(event) => setCoveredItem(index, event.target.value)}
                    style={fonts[lang]}
                    className={textClass}
                    placeholder={`Item ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </section>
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
          <Expenses content={current} lang={lang} />
        </div>
      </section>
    </div>
  );
}