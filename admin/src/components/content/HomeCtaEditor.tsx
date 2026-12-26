import { useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import HomeCTA from '../home/HomeCTA';
import {
  HOME_CTA_LANGUAGES,
  type ContentLang,
  type HomeCtaText,
} from '../../../../shared/homeCta';
import { useSingletonText, saveSingletonText, resetSingletonText } from '../../lib/contentDb';
import { homeCtaDefaults } from '../../../../shared/homeCta';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

type FieldKey = 'title1' | 'title2' | 'body' | 'btn';

export default function HomeCtaEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, HomeCtaText>>>({});
  const [message, setMessage] = useState('');
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('home_cta', lang, homeCtaDefaults);

  const current = drafts[lang] ?? stored;
  const language = HOME_CTA_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: HomeCtaText) => {
    setDrafts((all) => ({ ...all, [lang]: next }));
    setMessage('');
  };

  const setField = (key: FieldKey, value: string) => update({ ...current, [key]: value });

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
      await saveSingletonText('home_cta', lang, current);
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
      await resetSingletonText('home_cta', lang, homeCtaDefaults);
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
      {/* Language picker */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="text-base font-semibold text-black dark:text-white">Home CTA</h2>
            <p className="text-sm text-body mt-0.5">Edit the call-to-action banner at the bottom of the home page</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {HOME_CTA_LANGUAGES.map((item) => {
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

      <form
        onSubmit={handleSave}
        className="card"
      >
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
            <label className={labelClass} htmlFor="cta-title1">Title (first line)</label>
            <input
              id="cta-title1"
              lang={lang}
              dir="auto"
              type="text"
              value={current.title1}
              onChange={(event) => setField('title1', event.target.value)}
              style={fonts[lang]}
              className={textClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="cta-title2">Title (second line)</label>
            <input
              id="cta-title2"
              lang={lang}
              dir="auto"
              type="text"
              value={current.title2}
              onChange={(event) => setField('title2', event.target.value)}
              style={fonts[lang]}
              className={textClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="cta-body">Body text</label>
            <textarea
              id="cta-body"
              lang={lang}
              dir="auto"
              rows={3}
              value={current.body}
              onChange={(event) => setField('body', event.target.value)}
              style={fonts[lang]}
              className="w-full resize-y text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="cta-btn">Button label</label>
            <input
              id="cta-btn"
              lang={lang}
              dir="auto"
              type="text"
              value={current.btn}
              onChange={(event) => setField('btn', event.target.value)}
              style={fonts[lang]}
              className={textClass}
            />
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

      {/* Preview */}
      <section className="card">
        <div className="card-header">
          <h3 className="text-base font-semibold text-black dark:text-white" dir="auto">
            Live Preview — {language.native}
          </h3>
          <span className="badge bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">Preview</span>
        </div>
        <div className="p-5">
          <HomeCTA content={current} lang={lang} />
        </div>
      </section>
    </div>
  );
}