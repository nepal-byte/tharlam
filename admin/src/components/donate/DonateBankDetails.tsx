import { useState } from 'react';
import type { ContentLang, DonateBankText as DonateBankData } from '../../../../shared/donateBank';

const fonts: Record<ContentLang, React.CSSProperties> = {
  en: {},
  ne: { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" },
  bo: { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" },
};

export default function DonateBankDetails({ content, lang = 'en' }: {
  content: DonateBankData;
  lang?: ContentLang;
}) {
  const [activeTab, setActiveTab] = useState<'local' | 'international'>('local');

  return (
    <div className="card card-muted p-5">
      <div lang={lang} style={fonts[lang]}>
        <div className="mb-3 flex items-center gap-3">
          <div className="h-px w-8 bg-primary" />
          <span className="text-[11px] font-semibold uppercase tracking-widest text-bodydark">
            {content.eyebrow}
          </span>
        </div>
        <h2 className="page-title">
          {content.title}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-4">
            <button
              type="button"
              onClick={() => setActiveTab('local')}
              className={`px-3 py-2 text-left rounded-lg transition-colors ${
                activeTab === 'local' ? 'bg-black text-white dark:bg-neutral-700' : 'bg-gray text-bodydark dark:bg-graydark'
              }`}
            >
              <span className="block text-sm font-semibold">{content.localTab.title}</span>
              <span className="block text-[10px] opacity-70">{content.localTab.subtitle}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('international')}
              className={`px-3 py-2 text-left rounded-lg transition-colors ${
                activeTab === 'international' ? 'bg-black text-white dark:bg-neutral-700' : 'bg-gray text-bodydark dark:bg-graydark'
              }`}
            >
              <span className="block text-sm font-semibold">{content.internationalTab.title}</span>
              <span className="block text-[10px] opacity-70">{content.internationalTab.subtitle}</span>
            </button>
          </div>

          <div className="lg:col-span-8">
            <div className="subcard p-4 dark:border-graydark bg-gray-50 dark:bg-boxdark">
              <h3 className="text-lg font-bold text-black dark:text-white mb-4">
                {activeTab === 'local' ? content.localTitle : content.internationalTitle}
              </h3>
              
              <div className="space-y-3">
                {activeTab === 'local' ? (
                  <>
                    <BankRow label={content.labels.bankName} value={content.localBank.bankName} />
                    <BankRow label={content.labels.accountName} value={content.localBank.accountName} />
                    <BankRow label={content.labels.accountNumber} value={content.localBank.accountNumber} isMono />
                    <BankRow label={content.labels.branchName} value={content.localBank.branchName} />
                  </>
                ) : (
                  <>
                    <BankRow label={content.labels.bankName} value={content.internationalBank.bankName} />
                    <BankRow label={content.labels.accountName} value={content.internationalBank.accountName} />
                    <BankRow label={content.labels.accountNumber} value={content.internationalBank.accountNumber} isMono />
                    <BankRow label={content.labels.swift} value={content.internationalBank.swift} isMono />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BankRow({ label, value, isMono }: { label: string, value: string, isMono?: boolean }) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase text-neutral-500 dark:text-neutral-300">{label}</p>
      <p className={`text-sm text-black dark:text-white ${isMono ? 'font-mono' : ''}`}>{value}</p>
    </div>
  );
}