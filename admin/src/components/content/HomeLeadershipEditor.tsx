import { useRef, useState } from 'react';
import { Check, ImagePlus, RotateCcw, Save, Trash2 } from 'lucide-react';
import HomeLeadership from '../home/HomeLeadership';
import { fileToDataUrl } from '../../lib/image';
import {
  HOME_LEADERSHIP_LANGUAGES,
  type ContentLang,
  type HomeLeadershipText,
} from '../../../../shared/homeLeadership';
import { useSingletonText, saveSingletonText, resetSingletonText, useSingletonImages } from '../../lib/contentDb';
import { homeLeadershipDefaults } from '../../../../shared/homeLeadership';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

type HeadingKey = 'eyebrow' | 'title1' | 'title2';
type LeaderKey = 'name' | 'role' | 'imageLabel' | 'inspiration';

export default function HomeLeadershipEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, HomeLeadershipText>>>({});
  const [message, setMessage] = useState('');
  const [imageMessage, setImageMessage] = useState<{ index: number; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadIndex = useRef(0);
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('home_leadership', lang, homeLeadershipDefaults);
  const { images: images, setImageAt, clearImageAt } = useSingletonImages('home_leadership', 'homeLeadershipImages');

  const current = drafts[lang] ?? stored;
  const language = HOME_LEADERSHIP_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: HomeLeadershipText) => {
    setDrafts((all) => ({ ...all, [lang]: next }));
    setMessage('');
  };

  const setHeading = (key: HeadingKey, value: string) => update({ ...current, [key]: value });

  const setLeaderField = (index: number, key: LeaderKey, value: string) =>
    update({
      ...current,
      leaders: current.leaders.map((leader, i) => (i === index ? { ...leader, [key]: value } : leader)),
    });

  const setParagraph = (index: number, paragraph: number, value: string) =>
    update({
      ...current,
      leaders: current.leaders.map((leader, i) =>
        i === index
          ? { ...leader, message: leader.message.map((text, j) => (j === paragraph ? value : text)) }
          : leader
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
      await saveSingletonText('home_leadership', lang, current);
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
      await resetSingletonText('home_leadership', lang, homeLeadershipDefaults);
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
    uploadIndex.current = index;
    fileInputRef.current?.click();
  };

  const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const index = uploadIndex.current;
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setImageMessage({ index, text: 'Please choose an image file.' });
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setImageMessage({ index, text: 'Image is too large. Please choose one under 8 MB.' });
      return;
    }
    try {
      const dataUrl = await fileToDataUrl(file, { maxWidth: 900, maxHeight: 900, quality: 0.82 });
      await setImageAt(index, dataUrl);
      setImageMessage({ index, text: 'Photo updated on the home page.' });
    } catch {
      setImageMessage({ index, text: 'Could not read that image.' });
    }
  };

  const handleImageRemove = async (index: number) => {
    try {
      await clearImageAt(index);
      setImageMessage({ index, text: 'Photo removed. The placeholder is shown again.' });
    } catch {
      setImageMessage({ index, text: 'Could not remove the photo.' });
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
            <h2 className="text-base font-semibold text-black dark:text-white">Home Leadership</h2>
            <p className="text-sm text-body mt-0.5">Edit the leaders' messages shown on the home page</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {HOME_LEADERSHIP_LANGUAGES.map((item) => {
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

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageChange}
      />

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

        {/* Section heading */}
        <div className="grid grid-cols-1 gap-4 border-b border-border p-5 dark:border-graydark sm:grid-cols-3">
          {([
            ['eyebrow', 'Eyebrow'],
            ['title1', 'Title (first line)'],
            ['title2', 'Title (second line)'],
          ] as [HeadingKey, string][]).map(([key, label]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`leadership-${key}`}>{label}</label>
              <input
                id={`leadership-${key}`}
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

        {/* One card per leader */}
        <div className="space-y-5 p-5">
          {current.leaders.map((leader, index) => {
            const photo = images[index] ?? null;
            return (
              <section
                key={index}
                className="subcard dark:border-graydark"
              >
                <div className="card-header">
                  <h4 className="text-sm font-semibold text-black dark:text-white" dir="auto">
                    Leader {index + 1} — {leader.name}
                  </h4>
                </div>

                <div className="space-y-4 p-4">
                  {/* Photo (shared by all languages) */}
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="w-full shrink-0 overflow-hidden subcard bg-neutral-200 sm:w-36 dark:border-graydark dark:bg-neutral-700">
                      {photo ? (
                        <img src={photo} alt={leader.imageLabel} className="aspect-square w-full object-cover" />
                      ) : (
                        <div className="flex aspect-square w-full items-center justify-center px-3 text-center text-xs text-neutral-500 dark:text-neutral-300">
                          {leader.imageLabel}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col justify-center gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => pickImage(index)}
                          className="btn btn-primary"
                        >
                          <ImagePlus size={16} strokeWidth={1.75} />
                          {photo ? 'CHANGE PHOTO' : 'UPLOAD PHOTO'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleImageRemove(index)}
                          disabled={!photo}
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
                      {imageMessage?.index === index && (
                        <p className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                          <Check size={13} strokeWidth={2} /> {imageMessage.text}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass} htmlFor={`leader-${index}-name`}>Name</label>
                      <input
                        id={`leader-${index}-name`}
                        lang={lang}
                        dir="auto"
                        type="text"
                        value={leader.name}
                        onChange={(event) => setLeaderField(index, 'name', event.target.value)}
                        style={fonts[lang]}
                        className={textClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor={`leader-${index}-role`}>Role</label>
                      <input
                        id={`leader-${index}-role`}
                        lang={lang}
                        dir="auto"
                        type="text"
                        value={leader.role}
                        onChange={(event) => setLeaderField(index, 'role', event.target.value)}
                        style={fonts[lang]}
                        className={textClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass} htmlFor={`leader-${index}-alt`}>Photo alt text</label>
                      <input
                        id={`leader-${index}-alt`}
                        lang={lang}
                        dir="auto"
                        type="text"
                        value={leader.imageLabel}
                        onChange={(event) => setLeaderField(index, 'imageLabel', event.target.value)}
                        style={fonts[lang]}
                        className={textClass}
                      />
                    </div>

                    {leader.message.map((paragraph, p) => (
                      <div key={p} className="sm:col-span-2">
                        <label className={labelClass} htmlFor={`leader-${index}-p${p}`}>
                          Paragraph {p + 1}
                        </label>
                        <textarea
                          id={`leader-${index}-p${p}`}
                          lang={lang}
                          dir="auto"
                          rows={4}
                          value={paragraph}
                          onChange={(event) => setParagraph(index, p, event.target.value)}
                          style={fonts[lang]}
                          className="w-full resize-y text-sm"
                        />
                      </div>
                    ))}

                    <div className="sm:col-span-2">
                      <label className={labelClass} htmlFor={`leader-${index}-quote`}>Closing quote</label>
                      <textarea
                        id={`leader-${index}-quote`}
                        lang={lang}
                        dir="auto"
                        rows={2}
                        value={leader.inspiration}
                        onChange={(event) => setLeaderField(index, 'inspiration', event.target.value)}
                        style={fonts[lang]}
                        className="w-full resize-y text-sm"
                      />
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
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
          <HomeLeadership content={current} lang={lang} images={images} />
        </div>
      </section>
    </div>
  );
}