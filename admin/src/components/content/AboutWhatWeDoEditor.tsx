import { useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import AboutWhatWeDo from '../about/WhatWeDoSection';
import {
  ABOUT_WHAT_WE_DO_LANGUAGES,
  type ContentLang,
  type AboutWhatWeDoText,
} from '../../../../shared/aboutWhatWeDo';
import { useSingletonText, saveSingletonText, resetSingletonText } from '../../lib/contentDb';
import { aboutWhatWeDoDefaults } from '../../../../shared/aboutWhatWeDo';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

type HeadingKey = 'eyebrow' | 'title1' | 'title2' | 'body';
type ItemKey = 'heading' | 'content';

export default function AboutWhatWeDoEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [activePillar, setActivePillar] = useState(0); // 0 to 3
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, AboutWhatWeDoText>>>({});
  const [message, setMessage] = useState('');
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('about_what_we_do', lang, aboutWhatWeDoDefaults);

  const current = drafts[lang] ?? stored;
  const language = ABOUT_WHAT_WE_DO_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: AboutWhatWeDoText) => {
    setDrafts((all) => ({ ...all, [lang]: next }));
    setMessage('');
  };

  const setHeading = (key: HeadingKey, value: string) => update({ ...current, [key]: value });

  const setPillarTitle = (index: number, value: string) =>
    update({
      ...current,
      pillars: current.pillars.map((p, i) => (i === index ? { ...p, title: value } : p)),
    });

  const setItem = (pillarIndex: number, itemIndex: number, key: ItemKey, value: string) =>
    update({
      ...current,
      pillars: current.pillars.map((p, i) =>
        i === pillarIndex
          ? {
              ...p,
              items: p.items.map((item, j) => (j === itemIndex ? { ...item, [key]: value } : item)),
            }
          : p
      ),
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
      await saveSingletonText('about_what_we_do', lang, current);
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
      await resetSingletonText('about_what_we_do', lang, aboutWhatWeDoDefaults);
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

  const activePillarData = current.pillars[activePillar];

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="text-base font-semibold text-black dark:text-white">About: What We Do</h2>
            <p className="text-sm text-body mt-0.5">Edit the 4 pillars of development</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {ABOUT_WHAT_WE_DO_LANGUAGES.map((item) => {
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
          <div>
            <label className={labelClass} htmlFor="wwd-eyebrow">Eyebrow</label>
            <input
              id="wwd-eyebrow"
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
            <label className={labelClass} htmlFor="wwd-title1">Title (first line)</label>
            <input
              id="wwd-title1"
              lang={lang}
              dir="auto"
              type="text"
              value={current.title1}
              onChange={(event) => setHeading('title1', event.target.value)}
              style={fonts[lang]}
              className={textClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="wwd-title2">Title (second line)</label>
            <input
              id="wwd-title2"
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
            <label className={labelClass} htmlFor="wwd-body">Body text</label>
            <textarea
              id="wwd-body"
              lang={lang}
              dir="auto"
              rows={2}
              value={current.body}
              onChange={(event) => setHeading('body', event.target.value)}
              style={fonts[lang]}
              className="w-full resize-y text-sm"
            />
          </div>
        </div>

        <div className="border-b border-border bg-gray/10 p-5 dark:border-graydark dark:bg-boxdark-2/50">
          <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6 pb-2" role="tablist">
            {current.pillars.map((pillar, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={activePillar === index}
                onClick={() => setActivePillar(index)}
                className={`flex min-w-[150px] flex-col items-start gap-1 rounded-lg px-4 py-3 text-left transition-colors border ${
                  activePillar === index
                    ? 'bg-brand text-white border-brand shadow-sm'
                    : 'bg-white text-body border-border hover:bg-gray dark:bg-boxdark dark:border-graydark dark:hover:bg-graydark'
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Pillar {index + 1}</span>
                <span className="text-sm font-semibold truncate w-full">{pillar.title}</span>
              </button>
            ))}
          </div>

          <div className="space-y-6">
            <div>
              <label className={labelClass} htmlFor={`pillar-${activePillar}-title`}>Pillar Title</label>
              <input
                id={`pillar-${activePillar}-title`}
                lang={lang}
                dir="auto"
                type="text"
                value={activePillarData.title}
                onChange={(event) => setPillarTitle(activePillar, event.target.value)}
                style={fonts[lang]}
                className={textClass}
              />
            </div>

            <div className="space-y-4">
              {activePillarData.items.map((item, index) => (
                <div key={index} className="card p-4">
                  <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-body">Item {index + 1}</h4>
                  <div className="space-y-3">
                    <div>
                      <label className={labelClass} htmlFor={`item-${activePillar}-${index}-heading`}>Heading</label>
                      <input
                        id={`item-${activePillar}-${index}-heading`}
                        lang={lang}
                        dir="auto"
                        type="text"
                        value={item.heading}
                        onChange={(event) => setItem(activePillar, index, 'heading', event.target.value)}
                        style={fonts[lang]}
                        className={textClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor={`item-${activePillar}-${index}-content`}>Content</label>
                      <textarea
                        id={`item-${activePillar}-${index}-content`}
                        lang={lang}
                        dir="auto"
                        rows={2}
                        value={item.content}
                        onChange={(event) => setItem(activePillar, index, 'content', event.target.value)}
                        style={fonts[lang]}
                        className="w-full resize-y text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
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
          <AboutWhatWeDo content={current} lang={lang} />
        </div>
      </section>
    </div>
  );
}