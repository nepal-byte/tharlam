import { useRef, useState } from 'react';
import { Check, ImagePlus, RotateCcw, Save, Trash2 } from 'lucide-react';
import HomeIntro from '../home/HomeIntro';
import { fileToDataUrl } from '../../lib/image';
import {
  HOME_INTRO_LANGUAGES,
  type ContentLang,
  type HomeIntroField,
  type HomeIntroText,
} from '../../../../shared/homeIntro';
import { useSingletonText, saveSingletonText, resetSingletonText, useSingletonImage } from '../../lib/contentDb';
import { homeIntroDefaults } from '../../../../shared/homeIntro';

const fields: { key: HomeIntroField; label: string; multiline?: boolean; rows?: number }[] = [
  { key: 'eyebrow', label: 'Eyebrow' },
  { key: 'title1', label: 'Title (first line)' },
  { key: 'title2', label: 'Title (second line)' },
  { key: 'p1', label: 'Paragraph 1', multiline: true, rows: 4 },
  { key: 'p2', label: 'Paragraph 2', multiline: true, rows: 4 },
  { key: 'quote', label: 'Quote', multiline: true, rows: 2 },
  { key: 'p3', label: 'Paragraph 3', multiline: true, rows: 3 },
  { key: 'btnMore', label: 'Button label' },
  { key: 'imageLabel', label: 'Image alt text' },
];

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function HomeIntroEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, HomeIntroText>>>({});
  const [message, setMessage] = useState('');
  const [imageMessage, setImageMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('home_intro', lang, homeIntroDefaults);
  const { image: imageUrl, setImage, clearImage } = useSingletonImage('home_intro', 'homeIntroImage');

  const current = drafts[lang] ?? stored;
  const language = HOME_INTRO_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const handleChange = (key: HomeIntroField, value: string) => {
    setDrafts((all) => ({ ...all, [lang]: { ...current, [key]: value } }));
    setMessage('');
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    let saved = false;
    try {
      await saveSingletonText('home_intro', lang, current);
      saved = true;
    } catch {
      saved = false;
    }
    setDrafts((all) => {
      const next = { ...all };
      delete next[lang];
      return next;
    });
    if (saved) reloadText();
    setMessage(saved
      ? `Saved the ${language.label} text.`
      : 'Could not save — please try again.');
  };

  const handleReset = async () => {
    let reset = false;
    try {
      await resetSingletonText('home_intro', lang, homeIntroDefaults);
      reset = true;
    } catch {
      reset = false;
    }
    setDrafts((all) => {
      const next = { ...all };
      delete next[lang];
      return next;
    });
    if (reset) reloadText();
    setMessage(reset
      ? `Reset ${language.label} to the website default.`
      : 'Could not reset — please try again.');
  };

  const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setImageMessage('Please choose an image file.');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setImageMessage('Image is too large. Please choose one under 8 MB.');
      return;
    }
    try {
      const dataUrl = await fileToDataUrl(file, { maxWidth: 1200, maxHeight: 800, quality: 0.82 });
      await setImage(dataUrl);
      setImageMessage('Image updated on the home page.');
    } catch {
      setImageMessage('Could not read that image.');
    }
  };

  const handleImageRemove = async () => {
    try {
      await clearImage();
      setImageMessage('Image removed. The placeholder is shown again.');
    } catch {
      setImageMessage('Could not remove the image.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Language picker */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="text-base font-semibold text-black dark:text-white">Home Intro</h2>
            <p className="text-sm text-body mt-0.5">Edit the intro section shown on the home page</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {HOME_INTRO_LANGUAGES.map((item) => {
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
            Each language is saved separately. Reset restores the text already on the website.
            {isDirty && <span className="ml-1 font-medium text-amber-600 dark:text-amber-400">• Unsaved changes</span>}
          </p>
        </div>
      </div>

      {/* Image (shared by all languages) */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="text-base font-semibold text-black dark:text-white">Section Image</h3>
            <p className="text-sm text-body mt-0.5">Shown on the home page in every language</p>
          </div>
          <span className="badge bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">ALL LANGUAGES</span>
        </div>
        <div className="flex flex-col gap-5 p-5 sm:flex-row">
          <div className="w-full shrink-0 overflow-hidden subcard bg-neutral-200 sm:w-56 dark:border-graydark dark:bg-neutral-700">
            {imageUrl ? (
              <img src={imageUrl} alt={current.imageLabel} className="aspect-[4/2.3] w-full object-cover" />
            ) : (
              <div className="flex aspect-[4/2.3] w-full items-center justify-center px-3 text-center text-xs text-neutral-500 dark:text-neutral-300">
                {current.imageLabel}
              </div>
            )}
          </div>
          <div className="flex flex-1 flex-col justify-center gap-3">
            <p className="text-sm text-body">
              Replace the placeholder with a campus photo. The image is resized and saved in this browser.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn btn-primary"
              >
                <ImagePlus size={16} strokeWidth={1.75} />
                {imageUrl ? 'CHANGE IMAGE' : 'UPLOAD IMAGE'}
              </button>
              <button
                type="button"
                onClick={handleImageRemove}
                disabled={!imageUrl}
                className="btn btn-danger"
              >
                <Trash2 size={15} strokeWidth={1.75} />
                REMOVE
              </button>
            </div>
            <p className="text-xs text-body">JPG, PNG, WebP or GIF · max 8 MB · saved immediately</p>
            {imageMessage && (
              <p className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                <Check size={13} strokeWidth={2} /> {imageMessage}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Editor */}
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

        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.key} className={field.multiline ? 'sm:col-span-2' : ''}>
              <label className="field-label" htmlFor={`intro-${field.key}`}>
                {field.label}
              </label>
              {field.multiline ? (
                <textarea
                  id={`intro-${field.key}`}
                  lang={lang}
                  dir="auto"
                  rows={field.rows ?? 3}
                  value={current[field.key]}
                  onChange={(event) => handleChange(field.key, event.target.value)}
                  style={fonts[lang]}
                  className="w-full resize-y text-sm"
                />
              ) : (
                <input
                  id={`intro-${field.key}`}
                  lang={lang}
                  dir="auto"
                  type="text"
                  value={current[field.key]}
                  onChange={(event) => handleChange(field.key, event.target.value)}
                  style={fonts[lang]}
                  className="w-full text-sm"
                />
              )}
            </div>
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

      {/* Preview */}
      <section className="card">
        <div className="card-header">
          <h3 className="text-base font-semibold text-black dark:text-white" dir="auto">
            Live Preview — {language.native}
          </h3>
          <span className="badge bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">Preview</span>
        </div>
        <div className="p-5">
          <HomeIntro content={current} lang={lang} imageUrl={imageUrl} />
        </div>
      </section>
    </div>
  );
}
