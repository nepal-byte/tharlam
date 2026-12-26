import { useRef, useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import GalleryPreview from '../gallery/GalleryPreview';
import { fileToDataUrl } from '../../lib/image';
import {
  GALLERY_LANGUAGES,
  GALLERY_ITEMS_CONFIG,
  CATEGORY_KEYS,
  type ContentLang,
  type GalleryText,
  type CategoryKey,
} from '../../../../shared/gallery';
import { useSingletonText, saveSingletonText, resetSingletonText, useSingletonImages } from '../../lib/contentDb';
import { galleryDefaults } from '../../../../shared/gallery';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function GalleryEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [activeTab, setActiveTab] = useState<'hero' | 'categories' | 'items'>('hero');
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, GalleryText>>>({});
  const [message, setMessage] = useState('');
  const [imageMessage, setImageMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('gallery', lang, galleryDefaults);
  const { images: images, setImageAt, clearImageAt } = useSingletonImages('gallery', 'galleryImages');

  const current = drafts[lang] ?? stored;
  const language = GALLERY_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: GalleryText) => {
    setDrafts((all) => ({ ...all, [lang]: next }));
    setMessage('');
  };

  const setHeroField = (key: keyof GalleryText['hero'], value: string) => {
    update({ ...current, hero: { ...current.hero, [key]: value } });
  };

  const setCategoryField = (key: CategoryKey, value: string) => {
    update({ ...current, categories: { ...current.categories, [key]: value } });
  };

  const setItemField = (index: number, value: string) => {
    update({
      ...current,
      items: current.items.map((item, i) => (i === index ? value : item)),
    });
  };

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
      await saveSingletonText('gallery', lang, current);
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
      await resetSingletonText('gallery', lang, galleryDefaults);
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

  const pickImage = (index: number) => {
    setActiveItemIndex(index);
    fileInputRef.current?.click();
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
      const dataUrl = await fileToDataUrl(file, { maxWidth: 1200, maxHeight: 1200, quality: 0.82 });
      await setImageAt(activeItemIndex, dataUrl);
      setImageMessage('Photo updated on the website.');
    } catch {
      setImageMessage('Could not read that image.');
    }
  };

  const handleImageRemove = async (index: number) => {
    try {
      await clearImageAt(index);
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
            <h2 className="text-base font-semibold text-black dark:text-white">Gallery</h2>
            <p className="text-sm text-body mt-0.5">Manage the hero section, categories, and photos</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {GALLERY_LANGUAGES.map((item) => {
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
            Text is saved separately for each language. Photos are shared by all languages and saved immediately.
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

        {/* Sub-navigation for Gallery sections */}
        <div className="flex border-b border-border px-5 dark:border-graydark">
          {['hero', 'categories', 'items'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-body hover:text-black dark:hover:text-white'
              }`}
            >
              {tab === 'hero' ? 'Hero Section' : tab === 'categories' ? 'Categories' : 'Photo Grid'}
            </button>
          ))}
        </div>

        <div className="p-5">
          {activeTab === 'hero' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="gal-eyebrow">Eyebrow</label>
                <input
                  id="gal-eyebrow"
                  lang={lang}
                  dir="auto"
                  type="text"
                  value={current.hero.eyebrow}
                  onChange={(event) => setHeroField('eyebrow', event.target.value)}
                  style={fonts[lang]}
                  className={textClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="gal-title1">Title (first line)</label>
                <input
                  id="gal-title1"
                  lang={lang}
                  dir="auto"
                  type="text"
                  value={current.hero.title1}
                  onChange={(event) => setHeroField('title1', event.target.value)}
                  style={fonts[lang]}
                  className={textClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="gal-title2">Title (second line)</label>
                <input
                  id="gal-title2"
                  lang={lang}
                  dir="auto"
                  type="text"
                  value={current.hero.title2}
                  onChange={(event) => setHeroField('title2', event.target.value)}
                  style={fonts[lang]}
                  className={textClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="gal-body">Body</label>
                <textarea
                  id="gal-body"
                  lang={lang}
                  dir="auto"
                  rows={3}
                  value={current.hero.body}
                  onChange={(event) => setHeroField('body', event.target.value)}
                  style={fonts[lang]}
                  className="w-full resize-y text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="gal-alt">Photo alt text</label>
                <input
                  id="gal-alt"
                  lang={lang}
                  dir="auto"
                  type="text"
                  value={current.hero.imageLabel}
                  onChange={(event) => setHeroField('imageLabel', event.target.value)}
                  style={fonts[lang]}
                  className={textClass}
                />
              </div>
            </div>
          )}

          {activeTab === 'categories' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CATEGORY_KEYS.map((key) => (
                <div key={key}>
                  <label className={labelClass} htmlFor={`cat-${key}`}>Category: {key}</label>
                  <input
                    id={`cat-${key}`}
                    lang={lang}
                    dir="auto"
                    type="text"
                    value={current.categories[key]}
                    onChange={(event) => setCategoryField(key, event.target.value)}
                    style={fonts[lang]}
                    className={textClass}
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'items' && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY_ITEMS_CONFIG.map((config, index) => (
                <div key={index} className="subcard p-4 dark:border-graydark">
                  <h4 className="mb-2 text-xs font-semibold text-body">Item {index + 1} ({config.categoryKey})</h4>
                  <div className="mb-3 overflow-hidden rounded-lg bg-neutral-200 aspect-square dark:bg-neutral-700">
                    {images[index] ? (
                      <img src={images[index]!} alt={current.items[index]} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center p-2 text-center text-[10px] text-neutral-500 dark:text-neutral-300">
                        No Photo
                      </div>
                    )}
                  </div>
                  <div className="mb-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => pickImage(index)}
                      className="btn btn-primary btn-sm flex-1"
                    >
                      Upload
                    </button>
                    <button
                      type="button"
                      onClick={() => handleImageRemove(index)}
                      disabled={!images[index]}
                      className="btn btn-danger btn-sm"
                    >
                      Remove
                    </button>
                  </div>
                  <label className={labelClass} htmlFor={`item-${index}`}>Caption</label>
                  <input
                    id={`item-${index}`}
                    lang={lang}
                    dir="auto"
                    type="text"
                    value={current.items[index]}
                    onChange={(event) => setItemField(index, event.target.value)}
                    style={fonts[lang]}
                    className={textClass}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card-footer">
          <div className="flex items-center gap-2 text-sm text-body">
            {message && (
              <>
                <Check size={15} className="text-emerald-500" strokeWidth={2} />
                <span>{message}</span>
              </>
            )}
            {imageMessage && (
              <>
                <Check size={15} className="text-emerald-500" strokeWidth={2} />
                <span>{imageMessage}</span>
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
          <GalleryPreview content={current} lang={lang} images={images} />
        </div>
      </section>
    </div>
  );
}