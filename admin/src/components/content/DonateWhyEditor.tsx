import { useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import DonateWhy from '../donate/DonateWhy';
import {
  DONATE_WHY_LANGUAGES,
  type ContentLang,
  type DonateWhyText,
} from '../../../../shared/donateWhy';
import { useSingletonText, saveSingletonText, resetSingletonText } from '../../lib/contentDb';
import { donateWhyDefaults } from '../../../../shared/donateWhy';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

type HeadingKey = 'eyebrow' | 'title1' | 'title2';
type CardKey = 'title' | 'body';

export default function DonateWhyEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, DonateWhyText>>>({});
  const [message, setMessage] = useState('');
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('donate_why', lang, donateWhyDefaults);

  const current = drafts[lang] ?? stored;
  const language = DONATE_WHY_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: DonateWhyText) => {
    setDrafts((all) => ({ ...all, [lang]: next }));
    setMessage('');
  };

  const setHeading = (key: HeadingKey, value: string) => update({ ...current, [key]: value });

  const setCard = (index: number, key: CardKey, value: string) =>
    update({
      ...current,
      cards: current.cards.map((card, i) => (i === index ? { ...card, [key]: value } : card)),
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
      await saveSingletonText('donate_why', lang, current);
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
      await resetSingletonText('donate_why', lang, donateWhyDefaults);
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
            <h2 className="text-base font-semibold text-black dark:text-white">Donate: Why Donate</h2>
            <p className="text-sm text-body mt-0.5">Edit the 4 cards explaining why to donate</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {DONATE_WHY_LANGUAGES.map((item) => {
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
              <label className={labelClass} htmlFor={`why-${key}`}>{label}</label>
              <input
                id={`why-${key}`}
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
          {current.cards.map((card, index) => (
            <section key={index} className="subcard dark:border-graydark">
              <div className="border-b border-border px-4 py-3 dark:border-graydark">
                <h4 className="text-sm font-semibold text-black dark:text-white" dir="auto">
                  Card {index + 1} — {card.title}
                </h4>
              </div>
              <div className="space-y-4 p-4">
                <div>
                  <label className={labelClass} htmlFor={`card-${index}-title`}>Title</label>
                  <input
                    id={`card-${index}-title`}
                    lang={lang}
                    dir="auto"
                    type="text"
                    value={card.title}
                    onChange={(event) => setCard(index, 'title', event.target.value)}
                    style={fonts[lang]}
                    className={textClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor={`card-${index}-body`}>Body</label>
                  <textarea
                    id={`card-${index}-body`}
                    lang={lang}
                    dir="auto"
                    rows={3}
                    value={card.body}
                    onChange={(event) => setCard(index, 'body', event.target.value)}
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
          <DonateWhy content={current} lang={lang} />
        </div>
      </section>
    </div>
  );
}