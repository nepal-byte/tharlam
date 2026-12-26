import { useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import AboutGuidance from '../about/WhatGuidesSection';
import {
  ABOUT_GUIDANCE_LANGUAGES,
  type ContentLang,
  type AboutGuidanceText,
} from '../../../../shared/aboutGuidance';
import { useSingletonText, saveSingletonText, resetSingletonText } from '../../lib/contentDb';
import { aboutGuidanceDefaults } from '../../../../shared/aboutGuidance';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

type HeadingKey = 'eyebrow' | 'title1' | 'title2';
type ItemKey = 'title' | 'content';

export default function AboutGuidanceEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, AboutGuidanceText>>>({});
  const [message, setMessage] = useState('');
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('about_guidance', lang, aboutGuidanceDefaults);

  const current = drafts[lang] ?? stored;
  const language = ABOUT_GUIDANCE_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: AboutGuidanceText) => {
    setDrafts((all) => ({ ...all, [lang]: next }));
    setMessage('');
  };

  const setHeading = (key: HeadingKey, value: string) => update({ ...current, [key]: value });

  const setItem = (index: number, key: ItemKey, value: string) =>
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
      await saveSingletonText('about_guidance', lang, current);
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
      await resetSingletonText('about_guidance', lang, aboutGuidanceDefaults);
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
            <h2 className="text-base font-semibold text-black dark:text-white">About Guidance</h2>
            <p className="text-sm text-body mt-0.5">Edit the "What Guides Our Practice" section</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {ABOUT_GUIDANCE_LANGUAGES.map((item) => {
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

        <div className="grid grid-cols-1 gap-4 border-b border-border p-5 dark:border-graydark sm:grid-cols-3">
          {([
            ['eyebrow', 'Eyebrow'],
            ['title1', 'Title (first line)'],
            ['title2', 'Title (second line)'],
          ] as [HeadingKey, string][]).map(([key, label]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`guidance-${key}`}>{label}</label>
              <input
                id={`guidance-${key}`}
                lang={lang}
                dir="auto"
                type="text"
                value={current[key]}
                onChange={(event) => setHeading(key, event.target.value)}
                style={fonts[lang]}
                className={textClass}
              />
            </div>
          ))}
        </div>

        <div className="space-y-5 p-5">
          {current.items.map((item, index) => (
            <section key={index} className="subcard dark:border-graydark">
              <div className="card-header">
                <h4 className="text-sm font-semibold text-black dark:text-white" dir="auto">
                  Item {index + 1} — {item.title}
                </h4>
              </div>
              <div className="space-y-4 p-4">
                <div>
                  <label className={labelClass} htmlFor={`item-${index}-title`}>Title</label>
                  <input
                    id={`item-${index}-title`}
                    lang={lang}
                    dir="auto"
                    type="text"
                    value={item.title}
                    onChange={(event) => setItem(index, 'title', event.target.value)}
                    style={fonts[lang]}
                    className={textClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor={`item-${index}-content`}>Content</label>
                  <textarea
                    id={`item-${index}-content`}
                    lang={lang}
                    dir="auto"
                    rows={3}
                    value={item.content}
                    onChange={(event) => setItem(index, 'content', event.target.value)}
                    style={fonts[lang]}
                    className="w-full resize-y text-sm"
                  />
                </div>
              </div>
            </section>
          ))}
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
          <AboutGuidance content={current} lang={lang} />
        </div>
      </section>
    </div>
  );
}