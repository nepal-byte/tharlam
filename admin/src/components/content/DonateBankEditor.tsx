import { useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import DonateBankDetails from '../donate/DonateBankDetails';
import {
  DONATE_BANK_LANGUAGES,
  type ContentLang,
  type DonateBankText,
} from '../../../../shared/donateBank';
import { useSingletonText, saveSingletonText, resetSingletonText } from '../../lib/contentDb';
import { donateBankDefaults } from '../../../../shared/donateBank';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function DonateBankEditor() {
  const [lang, setLang] = useState<ContentLang>('en');
  const [activeTab, setActiveTab] = useState<'general' | 'local' | 'international'>('general');
  
  const [drafts, setDrafts] = useState<Partial<Record<ContentLang, DonateBankText>>>({});
  const [message, setMessage] = useState('');
  const { text: stored, hasOverride, reload: reloadText } = useSingletonText('donate_bank', lang, donateBankDefaults);

  const current = drafts[lang] ?? stored;
  const language = DONATE_BANK_LANGUAGES.find((item) => item.id === lang)!;
  const isDirty = Boolean(drafts[lang]);

  const switchLanguage = (next: ContentLang) => {
    setLang(next);
    setMessage('');
  };

  const update = (next: DonateBankText) => {
    setDrafts((all) => ({ ...all, [lang]: next }));
    setMessage('');
  };

  const setField = (key: string, value: string, section?: 'labels' | 'localBank' | 'internationalBank') => {
    if (section) {
      update({ ...current, [section]: { ...current[section], [key]: value } });
    } else {
      update({ ...current, [key]: value });
    }
  };

  const setTabField = (tab: 'localTab' | 'internationalTab', key: string, value: string) => {
    update({ ...current, [tab]: { ...current[tab], [key]: value } });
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
      await saveSingletonText('donate_bank', lang, current);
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
      await resetSingletonText('donate_bank', lang, donateBankDefaults);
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
            <h2 className="text-base font-semibold text-black dark:text-white">Bank Details</h2>
            <p className="text-sm text-body mt-0.5">Manage the local and international bank info</p>
          </div>
          <span className="badge bg-primary/10 text-primary">3 LANGUAGES</span>
        </div>
        <div className="p-5">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Content language">
            {DONATE_BANK_LANGUAGES.map((item) => {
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

        <div className="flex border-b border-border px-5 dark:border-graydark">
          {['general', 'local', 'international'].map((tab) => (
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
              {tab === 'general' ? 'General & Labels' : tab === 'local' ? 'Local Bank' : 'International Bank'}
            </button>
          ))}
        </div>

        <div className="p-5">
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="bank-eyebrow">Eyebrow</label>
                  <input id="bank-eyebrow" lang={lang} dir="auto" type="text" value={current.eyebrow} onChange={(e) => setField('eyebrow', e.target.value)} style={fonts[lang]} className={textClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="bank-title">Title</label>
                  <input id="bank-title" lang={lang} dir="auto" type="text" value={current.title} onChange={(e) => setField('title', e.target.value)} style={fonts[lang]} className={textClass} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="subcard p-4 dark:border-graydark">
                  <h4 className="mb-3 text-xs font-semibold uppercase text-body">Local Tab</h4>
                  <div className="space-y-3">
                    <div>
                      <label className={labelClass}>Title</label>
                      <input lang={lang} dir="auto" type="text" value={current.localTab.title} onChange={(e) => setTabField('localTab', 'title', e.target.value)} style={fonts[lang]} className={textClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Subtitle</label>
                      <input lang={lang} dir="auto" type="text" value={current.localTab.subtitle} onChange={(e) => setTabField('localTab', 'subtitle', e.target.value)} style={fonts[lang]} className={textClass} />
                    </div>
                  </div>
                </div>
                <div className="subcard p-4 dark:border-graydark">
                  <h4 className="mb-3 text-xs font-semibold uppercase text-body">International Tab</h4>
                  <div className="space-y-3">
                    <div>
                      <label className={labelClass}>Title</label>
                      <input lang={lang} dir="auto" type="text" value={current.internationalTab.title} onChange={(e) => setTabField('internationalTab', 'title', e.target.value)} style={fonts[lang]} className={textClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Subtitle</label>
                      <input lang={lang} dir="auto" type="text" value={current.internationalTab.subtitle} onChange={(e) => setTabField('internationalTab', 'subtitle', e.target.value)} style={fonts[lang]} className={textClass} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="bank-local-title">Local Section Title</label>
                  <input id="bank-local-title" lang={lang} dir="auto" type="text" value={current.localTitle} onChange={(e) => setField('localTitle', e.target.value)} style={fonts[lang]} className={textClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="bank-intl-title">International Section Title</label>
                  <input id="bank-intl-title" lang={lang} dir="auto" type="text" value={current.internationalTitle} onChange={(e) => setField('internationalTitle', e.target.value)} style={fonts[lang]} className={textClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="bank-copy">Copy Button Text</label>
                  <input id="bank-copy" lang={lang} dir="auto" type="text" value={current.copyBtn} onChange={(e) => setField('copyBtn', e.target.value)} style={fonts[lang]} className={textClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="bank-copied">Copied Button Text</label>
                  <input id="bank-copied" lang={lang} dir="auto" type="text" value={current.copiedBtn} onChange={(e) => setField('copiedBtn', e.target.value)} style={fonts[lang]} className={textClass} />
                </div>
              </div>

              <div className="subcard p-4 dark:border-graydark">
                <h4 className="mb-3 text-xs font-semibold uppercase text-body">Field Labels</h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className={labelClass}>Bank Name</label>
                    <input lang={lang} dir="auto" type="text" value={current.labels.bankName} onChange={(e) => setField('bankName', e.target.value, 'labels')} style={fonts[lang]} className={textClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Account Name</label>
                    <input lang={lang} dir="auto" type="text" value={current.labels.accountName} onChange={(e) => setField('accountName', e.target.value, 'labels')} style={fonts[lang]} className={textClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Account Number</label>
                    <input lang={lang} dir="auto" type="text" value={current.labels.accountNumber} onChange={(e) => setField('accountNumber', e.target.value, 'labels')} style={fonts[lang]} className={textClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Branch Name</label>
                    <input lang={lang} dir="auto" type="text" value={current.labels.branchName} onChange={(e) => setField('branchName', e.target.value, 'labels')} style={fonts[lang]} className={textClass} />
                  </div>
                  <div>
                    <label className={labelClass}>SWIFT Code</label>
                    <input lang={lang} dir="auto" type="text" value={current.labels.swift} onChange={(e) => setField('swift', e.target.value, 'labels')} style={fonts[lang]} className={textClass} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'local' && (
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Bank Name</label>
                <input lang={lang} dir="auto" type="text" value={current.localBank.bankName} onChange={(e) => setField('bankName', e.target.value, 'localBank')} style={fonts[lang]} className={textClass} />
              </div>
              <div>
                <label className={labelClass}>Account Name</label>
                <input lang={lang} dir="auto" type="text" value={current.localBank.accountName} onChange={(e) => setField('accountName', e.target.value, 'localBank')} style={fonts[lang]} className={textClass} />
              </div>
              <div>
                <label className={labelClass}>Account Number</label>
                <input lang={lang} dir="auto" type="text" value={current.localBank.accountNumber} onChange={(e) => setField('accountNumber', e.target.value, 'localBank')} style={fonts[lang]} className={textClass} />
              </div>
              <div>
                <label className={labelClass}>Branch Name</label>
                <input lang={lang} dir="auto" type="text" value={current.localBank.branchName} onChange={(e) => setField('branchName', e.target.value, 'localBank')} style={fonts[lang]} className={textClass} />
              </div>
            </div>
          )}

          {activeTab === 'international' && (
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Bank Name</label>
                <input lang={lang} dir="auto" type="text" value={current.internationalBank.bankName} onChange={(e) => setField('bankName', e.target.value, 'internationalBank')} style={fonts[lang]} className={textClass} />
              </div>
              <div>
                <label className={labelClass}>Account Name</label>
                <input lang={lang} dir="auto" type="text" value={current.internationalBank.accountName} onChange={(e) => setField('accountName', e.target.value, 'internationalBank')} style={fonts[lang]} className={textClass} />
              </div>
              <div>
                <label className={labelClass}>Account Number</label>
                <input lang={lang} dir="auto" type="text" value={current.internationalBank.accountNumber} onChange={(e) => setField('accountNumber', e.target.value, 'internationalBank')} style={fonts[lang]} className={textClass} />
              </div>
              <div>
                <label className={labelClass}>SWIFT Code</label>
                <input lang={lang} dir="auto" type="text" value={current.internationalBank.swift} onChange={(e) => setField('swift', e.target.value, 'internationalBank')} style={fonts[lang]} className={textClass} />
              </div>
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
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={handleReset} className="btn btn-secondary">
              <RotateCcw size={15} strokeWidth={1.75} /> RESET {language.label.toUpperCase()}
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} strokeWidth={1.75} /> SAVE {language.label.toUpperCase()}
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
          <DonateBankDetails content={current} lang={lang} />
        </div>
      </section>
    </div>
  );
}