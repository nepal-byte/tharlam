import { useRef, useState } from 'react';
import { Check, ImagePlus, RotateCcw, Save, Trash2 } from 'lucide-react';
import StudentsHero from '../districts/DistrictsHero';
import { fileToDataUrl } from '../../lib/image';
import {
  STUDENTS_HERO_LANGUAGES,
  type ContentLang,
  type StudentsHeroText,
} from '../../../../shared/studentsHero';
import { useSingletonText, saveSingletonText, resetSingletonText, useSingletonImage } from '../../lib/contentDb';
import { studentsHeroDefaults } from '../../../../shared/studentsHero';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

type FieldKey = 'eyebrow' | 'title1' | 'title2' | 'p1' | 'p2' | 'imageLabel';

export default function StudentsHeroEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, StudentsHeroText>>>({});
  const [message, setMessage] = useState('');
  const [imageMessage, setImageMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('students_hero', lang, studentsHeroDefaults);
  const { image: image, setImage, clearImage } = useSingletonImage('students_hero', 'studentsHeroImage');

  const current = drafts[lang] ?? stored;
  const language = STUDENTS_HERO_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: StudentsHeroText) => {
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
      await saveSingletonText('students_hero', lang, current);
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
      await resetSingletonText('students_hero', lang, studentsHeroDefaults);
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
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="text-base font-semibold text-black dark:text-white">Students Hero</h2>
            <p className="text-sm text-body mt-0.5">Edit the top banner of the Students page</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {STUDENTS_HERO_LANGUAGES.map((item) => {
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

        <div className="border-b border-border p-5 dark:border-graydark">
          <h4 className="mb-3 text-sm font-semibold text-black dark:text-white">Section Photo</h4>
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="w-full shrink-0 overflow-hidden subcard bg-neutral-200 sm:w-48 dark:border-graydark dark:bg-neutral-700">
              {image ? (
                <img src={image} alt={current.imageLabel} className="aspect-[4/3] w-full object-cover" />
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center px-3 text-center text-xs text-neutral-500 dark:text-neutral-300">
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

        <div className="grid grid-cols-1 gap-4 border-b border-border p-5 dark:border-graydark sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="stu-hero-eyebrow">Eyebrow</label>
            <input
              id="stu-hero-eyebrow"
              lang={lang}
              dir="auto"
              type="text"
              value={current.eyebrow}
              onChange={(event) => setField('eyebrow', event.target.value)}
              style={fonts[lang]}
              className={textClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="stu-hero-title1">Title (first line)</label>
            <input
              id="stu-hero-title1"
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
            <label className={labelClass} htmlFor="stu-hero-title2">Title (second line)</label>
            <input
              id="stu-hero-title2"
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
            <label className={labelClass} htmlFor="stu-hero-p1">Paragraph 1</label>
            <textarea
              id="stu-hero-p1"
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
            <label className={labelClass} htmlFor="stu-hero-p2">Paragraph 2</label>
            <textarea
              id="stu-hero-p2"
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
            <label className={labelClass} htmlFor="stu-hero-alt">Photo alt text</label>
            <input
              id="stu-hero-alt"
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

      <section className="card">
        <div className="card-header">
          <h3 className="text-base font-semibold text-black dark:text-white" dir="auto">
            Live Preview — {language.native}
          </h3>
          <span className="badge bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">Preview</span>
        </div>
        <div className="p-5">
          <StudentsHero content={current} lang={lang} image={image} />
        </div>
      </section>
    </div>
  );
}