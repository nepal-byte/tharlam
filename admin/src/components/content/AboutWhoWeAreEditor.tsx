import { useRef, useState } from 'react';
import { Check, ImagePlus, RotateCcw, Save, Trash2 } from 'lucide-react';
import AboutWhoWeAre from '../about/AboutWhoWeAre';
import { fileToDataUrl } from '../../lib/image';
import {
  ABOUT_WHO_WE_ARE_LANGUAGES,
  type ContentLang,
  type AboutWhoWeAreText,
} from '../../../../shared/aboutWhoWeAre';
import { useSingletonText, saveSingletonText, resetSingletonText, useSingletonImage } from '../../lib/contentDb';
import { aboutWhoWeAreDefaults } from '../../../../shared/aboutWhoWeAre';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

type FieldKey = 'eyebrow' | 'title' | 'p1' | 'p2' | 'p3' | 'imageLabel';

export default function AboutWhoWeAreEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, AboutWhoWeAreText>>>({});
  const [message, setMessage] = useState('');
  const [imageMessage, setImageMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('about_who_we_are', lang, aboutWhoWeAreDefaults);
  const { image: image, setImage, clearImage } = useSingletonImage('about_who_we_are', 'aboutWhoWeAreImage');

  const current = drafts[lang] ?? stored;
  const language = ABOUT_WHO_WE_ARE_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: AboutWhoWeAreText) => {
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
      await saveSingletonText('about_who_we_are', lang, current);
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
      await resetSingletonText('about_who_we_are', lang, aboutWhoWeAreDefaults);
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

  const pickImage = () => fileInputRef.current?.click();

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
      const dataUrl = await fileToDataUrl(file, { maxWidth: 1200, maxHeight: 1200, quality: 0.82 });
      await setImage(dataUrl);
      setImageMessage('Photo updated on the website.');
    } catch {
      setImageMessage('Could not read that image.');
    }
  };

  const handleImageRemove = async () => {
    try {
      await clearImage();
      setImageMessage('Photo removed. The placeholder is shown again.');
    } catch {
      setImageMessage('Could not remove the photo.');
    }
  };

  const textClass = 'w-full text-sm';
  const labelClass = 'field-label';

  return (
    <div className="space-y-6">
      {/* Language picker */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="text-base font-semibold text-black dark:text-white">About: Who We Are</h2>
            <p className="text-sm text-body mt-0.5">Edit the intro section on the About page</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {ABOUT_WHO_WE_ARE_LANGUAGES.map((item) => {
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
            Text is saved separately for each language. The photo is shared by all languages and saved immediately.
            {isDirty && <span className="ml-1 font-medium text-amber-600 dark:text-amber-400">• Unsaved changes</span>}
          </p>
        </div>
      </div>

      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />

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

        {/* Photo */}
        <div className="border-b border-border p-5 dark:border-graydark">
          <h4 className="mb-3 text-sm font-semibold text-black dark:text-white">Section Photo</h4>
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="w-full shrink-0 overflow-hidden subcard bg-neutral-200 sm:w-48 dark:border-graydark dark:bg-neutral-700">
              {image ? (
                <img src={image} alt={current.imageLabel} className="aspect-[16/9] w-full object-cover" />
              ) : (
                <div className="flex aspect-[16/9] w-full items-center justify-center px-3 text-center text-xs text-neutral-500 dark:text-neutral-300">
                  {current.imageLabel}
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col justify-center gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={pickImage}
                  className="btn btn-primary"
                >
                  <ImagePlus size={16} strokeWidth={1.75} />
                  {image ? 'CHANGE PHOTO' : 'UPLOAD PHOTO'}
                </button>
                <button
                  type="button"
                  onClick={handleImageRemove}
                  disabled={!image}
                  className="btn btn-danger"
                >
                  <Trash2 size={15} strokeWidth={1.75} />
                  REMOVE
                </button>
                <span className="badge bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  ALL LANGUAGES
                </span>
              </div>
              <p className="text-xs text-body">JPG, PNG, WebP or GIF · max 8 MB · saved immediately</p>
              {imageMessage && (
                <p className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                  <Check size={13} strokeWidth={2} /> {imageMessage}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Text fields */}
        <div className="grid grid-cols-1 gap-4 border-b border-border p-5 dark:border-graydark sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="who-eyebrow">Eyebrow</label>
            <input
              id="who-eyebrow"
              lang={lang}
              dir="auto"
              type="text"
              value={current.eyebrow}
              onChange={(event) => setField('eyebrow', event.target.value)}
              style={fonts[lang]}
              className={textClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="who-title">Title</label>
            <input
              id="who-title"
              lang={lang}
              dir="auto"
              type="text"
              value={current.title}
              onChange={(event) => setField('title', event.target.value)}
              style={fonts[lang]}
              className={textClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="who-p1">Paragraph 1</label>
            <textarea
              id="who-p1"
              lang={lang}
              dir="auto"
              rows={3}
              value={current.p1}
              onChange={(event) => setField('p1', event.target.value)}
              style={fonts[lang]}
              className="w-full resize-y text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="who-p2">Paragraph 2</label>
            <textarea
              id="who-p2"
              lang={lang}
              dir="auto"
              rows={3}
              value={current.p2}
              onChange={(event) => setField('p2', event.target.value)}
              style={fonts[lang]}
              className="w-full resize-y text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="who-p3">Paragraph 3</label>
            <textarea
              id="who-p3"
              lang={lang}
              dir="auto"
              rows={3}
              value={current.p3}
              onChange={(event) => setField('p3', event.target.value)}
              style={fonts[lang]}
              className="w-full resize-y text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="who-alt">Photo alt text</label>
            <input
              id="who-alt"
              lang={lang}
              dir="auto"
              type="text"
              value={current.imageLabel}
              onChange={(event) => setField('imageLabel', event.target.value)}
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
          <AboutWhoWeAre content={current} lang={lang} image={image} />
        </div>
      </section>
    </div>
  );
}