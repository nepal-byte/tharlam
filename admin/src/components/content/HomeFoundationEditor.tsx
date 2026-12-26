import { useRef, useState } from 'react';
import { Check, ImagePlus, RotateCcw, Save, Trash2 } from 'lucide-react';
// Import the frontend component for the Live Preview
import HomeFoundation from '../home/HomeFoundation';
import { fileToDataUrl } from '../../lib/image';
import {
  HOME_FOUNDATION_LANGUAGES,
  type ContentLang,
  type FoundationText,
} from '../../../../shared/homeFoundation';
import { useSingletonText, saveSingletonText, resetSingletonText, useSingletonImage } from '../../lib/contentDb';
import { homeFoundationDefaults } from '../../../../shared/homeFoundation';

type HeaderField = 'eyebrow' | 'title1' | 'title2' | 'valuesTitle' | 'imageLabel';

const fields: { key: HeaderField; label: string }[] = [
  { key: 'eyebrow', label: 'Eyebrow' },
  { key: 'title1', label: 'Title Line 1' },
  { key: 'title2', label: 'Title Line 2' },
  { key: 'valuesTitle', label: 'Core Values Heading' },
  { key: 'imageLabel', label: 'Image Alt Label' },
];

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function HomeFoundationEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, FoundationText>>>({});
  const [message, setMessage] = useState('');
  const [imageMessage, setImageMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('home_foundation', lang, homeFoundationDefaults);
  const { image: imageUrl, setImage, clearImage } = useSingletonImage('home_foundation', 'homeFoundationImage');

  const current = drafts[lang] ?? stored;
  const language = HOME_FOUNDATION_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);
  const previewImage = imageUrl ?? current.imageUrl ?? null;

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const handleChange = (key: HeaderField, value: string) => {
    setDrafts((all) => ({ ...all, [lang]: { ...current, [key]: value } as FoundationText }));
    setMessage('');
  };

  const handleItemChange = (
    index: number,
    key: 'titleFallback' | 'bodyFallback',
    value: string
  ) => {
    const items = current.foundationItems.map((item, i) =>
      i === index ? { ...item, [key]: value } : item
    );
    setDrafts((all) => ({ ...all, [lang]: { ...current, foundationItems: items } }));
    setMessage('');
  };

  const handleValueChange = (
    index: number,
    key: 'titleFallback' | 'bodyFallback',
    value: string
  ) => {
    const values = current.coreValues.map((entry, i) =>
      i === index ? { ...entry, [key]: value } : entry
    );
    setDrafts((all) => ({ ...all, [lang]: { ...current, coreValues: values } }));
    setMessage('');
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    let saved = false;
    try {
      await saveSingletonText('home_foundation', lang, current);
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
    setMessage(
      saved
        ? `Saved the ${language.label} Home Foundation content.`
        : 'Could not save — please try again.'
    );
  };

  const handleReset = async () => {
    let reset = false;
    try {
      await resetSingletonText('home_foundation', lang, homeFoundationDefaults);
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
    setMessage(
      reset
        ? `Reset ${language.label} to the website default.`
        : 'Could not reset — please try again.'
    );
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
      setImageMessage('Photo updated on the home page.');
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

  return (
    <div className="space-y-6">
      {/* Language picker */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="text-base font-semibold text-black dark:text-white">Home Foundation</h2>
            <p className="mt-0.5 text-sm text-body">Mission, vision &amp; core values on the home page</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {HOME_FOUNDATION_LANGUAGES.map((item) => {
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
            Each language is saved separately. Open the website from this same site address to see the changes.
            {isDirty && <span className="ml-1 font-medium text-amber-600 dark:text-amber-400">• Unsaved changes</span>}
          </p>
        </div>
      </div>

      {/* Section photo (shared by all languages) */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="text-base font-semibold text-black dark:text-white">Section Photo</h3>
            <p className="mt-0.5 text-sm text-body">Shown on the home page in every language</p>
          </div>
          <span className="badge bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">ALL LANGUAGES</span>
        </div>
        <div className="flex flex-col gap-5 p-5 sm:flex-row">
          <div className="w-full shrink-0 overflow-hidden subcard bg-neutral-200 sm:w-56 dark:border-graydark dark:bg-neutral-700">
            {previewImage ? (
              <img
                src={previewImage}
                alt={current.imageLabel}
                className="aspect-[16/15] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[16/15] w-full items-center justify-center px-3 text-center text-xs text-neutral-500 dark:text-neutral-300">
                {current.imageLabel}
              </div>
            )}
          </div>
          <div className="flex flex-1 flex-col justify-center gap-3">
            <p className="text-sm text-body">
              Replace the placeholder with a school photo. The image is resized and saved in this browser.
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
                {previewImage ? 'CHANGE PHOTO' : 'UPLOAD PHOTO'}
              </button>
              <button
                type="button"
                onClick={handleImageRemove}
                disabled={!previewImage}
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

      {/* Editor Form */}
      <form
        onSubmit={handleSave}
        className="card"
      >
        <div className="card-header">
          <div>
            <h3 className="text-base font-semibold text-black dark:text-white" dir="auto">
              Editing: {language.native}
            </h3>
            <p className="mt-0.5 text-sm text-body">{language.label} version of the section</p>
          </div>
          <span
            className={`badge ${
              isDirty
                ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                : hasOverride
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            {isDirty ? 'UNSAVED' : hasOverride ? 'CUSTOM TEXT' : 'DEFAULT TEXT'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 p-5" lang={lang} style={fonts[lang]}>
          {/* Section Header Fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.key}>
                <label className="field-label" htmlFor={`foundation-${field.key}`}>
                  {field.label}
                </label>
                <input
                  id={`foundation-${field.key}`}
                  type="text"
                  lang={lang}
                  dir="auto"
                  value={current[field.key]}
                  onChange={(event) => handleChange(field.key, event.target.value)}
                  className="w-full text-sm"
                />
              </div>
            ))}
          </div>

          <hr className="border-border dark:border-graydark" />

          {/* Mission & Vision */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-black dark:text-white">Mission &amp; Vision</h4>
            {current.foundationItems.map((item, i) => (
              <div
                key={item.number}
                className="grid grid-cols-1 gap-4 subcard bg-gray/30 p-4 dark:border-graydark dark:bg-boxdark-2/30 sm:grid-cols-2"
              >
                <div className="sm:col-span-2">
                  <label className="field-label">
                    Item {item.number} Title
                  </label>
                  <input
                    type="text"
                    lang={lang}
                    dir="auto"
                    value={item.titleFallback}
                    onChange={(event) => handleItemChange(i, 'titleFallback', event.target.value)}
                    className="w-full text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label">
                    Item {item.number} Body
                  </label>
                  <textarea
                    rows={3}
                    lang={lang}
                    dir="auto"
                    value={item.bodyFallback}
                    onChange={(event) => handleItemChange(i, 'bodyFallback', event.target.value)}
                    className="w-full resize-y text-sm"
                  />
                </div>
              </div>
            ))}
          </div>

          <hr className="border-border dark:border-graydark" />

          {/* Core Values */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-black dark:text-white">Core Values</h4>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {current.coreValues.map((value, i) => (
                <div
                  key={value.titleKey}
                  className="flex flex-col gap-3 subcard bg-gray/30 p-4 dark:border-graydark dark:bg-boxdark-2/30"
                >
                  <div>
                    <label className="field-label truncate">
                      Value {i + 1} Title
                    </label>
                    <input
                      type="text"
                      lang={lang}
                      dir="auto"
                      value={value.titleFallback}
                      onChange={(event) => handleValueChange(i, 'titleFallback', event.target.value)}
                      className="w-full text-sm"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="field-label truncate">
                      Value {i + 1} Body
                    </label>
                    <textarea
                      rows={4}
                      lang={lang}
                      dir="auto"
                      value={value.bodyFallback}
                      onChange={(event) => handleValueChange(i, 'bodyFallback', event.target.value)}
                      className="h-full w-full resize-none text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Bar */}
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

      {/* Live Preview Section */}
      <section className="card">
        <div className="card-header">
          <h3 className="text-base font-semibold text-black dark:text-white" dir="auto">
            Live Preview — {language.native}
          </h3>
          <span className="badge bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">Preview</span>
        </div>
        <div className="p-5">
          {/* Pass the draft `current` data to the frontend component to render live */}
          <HomeFoundation content={current} lang={lang} imageUrl={previewImage} />
        </div>
      </section>
    </div>
  );
}
