import { useEffect, useRef, useState } from 'react';
import { Copy, Check } from 'lucide-react';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useDonateBankText } from '../../lib/donateBank';

export default function DonateBankDetails() {
  const { lang } = useLanguage();
  const content = useDonateBankText(lang);
  const [activeTab, setActiveTab] = useState('local');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyTimeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copyTimeoutRef.current), []);

  const handleCopy = async (text: string, fieldName: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!copied) return;
      }

      setCopiedField(fieldName);
      window.clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = window.setTimeout(() => setCopiedField(null), 2000);
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
    }
  };

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section bg="neutral">
      <div lang={lang} style={fontStyle}>
        <div className="eyebrow-row">
          <div className="eyebrow-rule" />
          <span className="eyebrow">
            {content.eyebrow}
          </span>
        </div>
        
        <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05] mb-8 lg:mb-12">
          {content.title}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left - Buttons */}
          <div className="lg:col-span-3">
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                onClick={() => setActiveTab('local')}
                className={`tab-button ${activeTab === 'local' ? 'tab-button-active' : ''}`}
              >
                <span className="block text-sm font-semibold">
                  {content.localTab.title}
                </span>
                <span className="block text-xs mt-1 opacity-70">
                  {content.localTab.subtitle}
                </span>
              </button>
              <button
                onClick={() => setActiveTab('international')}
                className={`tab-button ${activeTab === 'international' ? 'tab-button-active' : ''}`}
              >
                <span className="block text-sm font-semibold">
                  {content.internationalTab.title}
                </span>
                <span className="block text-xs mt-1 opacity-70">
                  {content.internationalTab.subtitle}
                </span>
              </button>
            </div>
          </div>

          {/* Right - Content */}
          <div className="lg:col-span-9">
            {activeTab === 'local' && (
              <div className="card p-6 md:p-8">
                <h3 className="font-display text-lg md:text-xl font-bold mb-6">
                  {content.localTitle}
                </h3>
                <div className="space-y-5 text-sm md:text-base">
                  <div>
                    <p className="meta-label">
                      {content.labels.bankName}
                    </p>
                    <div className="flex items-start sm:items-center justify-between gap-2">
                      <p className="text-neutral-900 break-words min-w-0 flex-1">{content.localBank.bankName}</p>
                      <button
                        onClick={() => handleCopy(content.localBank.bankName, 'local-bank')}
                        className="copy-btn"
                      >
                        {copiedField === 'local-bank' ? <Check size={14} /> : <Copy size={14} />}
                        {copiedField === 'local-bank' ? content.copiedBtn : content.copyBtn}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="meta-label">
                      {content.labels.accountName}
                    </p>
                    <div className="flex items-start sm:items-center justify-between gap-2">
                      <p className="text-neutral-900 break-words min-w-0 flex-1">{content.localBank.accountName}</p>
                      <button
                        onClick={() => handleCopy(content.localBank.accountName, 'local-account-name')}
                        className="copy-btn"
                      >
                        {copiedField === 'local-account-name' ? <Check size={14} /> : <Copy size={14} />}
                        {copiedField === 'local-account-name' ? content.copiedBtn : content.copyBtn}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="meta-label">
                      {content.labels.accountNumber}
                    </p>
                    <div className="flex items-start sm:items-center justify-between gap-2">
                      <p className="text-neutral-900 font-mono break-all min-w-0 flex-1">{content.localBank.accountNumber}</p>
                      <button
                        onClick={() => handleCopy(content.localBank.accountNumber, 'local-account-number')}
                        className="copy-btn"
                      >
                        {copiedField === 'local-account-number' ? <Check size={14} /> : <Copy size={14} />}
                        {copiedField === 'local-account-number' ? content.copiedBtn : content.copyBtn}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="meta-label">
                      {content.labels.branchName}
                    </p>
                    <div className="flex items-start sm:items-center justify-between gap-2">
                      <p className="text-neutral-900 break-words min-w-0 flex-1">{content.localBank.branchName}</p>
                      <button
                        onClick={() => handleCopy(content.localBank.branchName, 'local-branch')}
                        className="copy-btn"
                      >
                        {copiedField === 'local-branch' ? <Check size={14} /> : <Copy size={14} />}
                        {copiedField === 'local-branch' ? content.copiedBtn : content.copyBtn}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'international' && (
              <div className="card p-6 md:p-8">
                <h3 className="font-display text-lg md:text-xl font-bold mb-6">
                  {content.internationalTitle}
                </h3>
                <div className="space-y-5 text-sm md:text-base">
                  <div>
                    <p className="meta-label">
                      {content.labels.bankName}
                    </p>
                    <div className="flex items-start sm:items-center justify-between gap-2">
                      <p className="text-neutral-900 break-words min-w-0 flex-1">{content.internationalBank.bankName}</p>
                      <button
                        onClick={() => handleCopy(content.internationalBank.bankName, 'intl-bank')}
                        className="copy-btn"
                      >
                        {copiedField === 'intl-bank' ? <Check size={14} /> : <Copy size={14} />}
                        {copiedField === 'intl-bank' ? content.copiedBtn : content.copyBtn}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="meta-label">
                      {content.labels.accountName}
                    </p>
                    <div className="flex items-start sm:items-center justify-between gap-2">
                      <p className="text-neutral-900 break-words min-w-0 flex-1">{content.internationalBank.accountName}</p>
                      <button
                        onClick={() => handleCopy(content.internationalBank.accountName, 'intl-account-name')}
                        className="copy-btn"
                      >
                        {copiedField === 'intl-account-name' ? <Check size={14} /> : <Copy size={14} />}
                        {copiedField === 'intl-account-name' ? content.copiedBtn : content.copyBtn}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="meta-label">
                      {content.labels.accountNumber}
                    </p>
                    <div className="flex items-start sm:items-center justify-between gap-2">
                      <p className="text-neutral-900 font-mono break-all min-w-0 flex-1">{content.internationalBank.accountNumber}</p>
                      <button
                        onClick={() => handleCopy(content.internationalBank.accountNumber, 'intl-account-number')}
                        className="copy-btn"
                      >
                        {copiedField === 'intl-account-number' ? <Check size={14} /> : <Copy size={14} />}
                        {copiedField === 'intl-account-number' ? content.copiedBtn : content.copyBtn}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="meta-label">
                      {content.labels.swift}
                    </p>
                    <div className="flex items-start sm:items-center justify-between gap-2">
                      <p className="text-neutral-900 font-mono break-all min-w-0 flex-1">{content.internationalBank.swift}</p>
                      <button
                        onClick={() => handleCopy(content.internationalBank.swift, 'intl-swift')}
                        className="copy-btn"
                      >
                        {copiedField === 'intl-swift' ? <Check size={14} /> : <Copy size={14} />}
                        {copiedField === 'intl-swift' ? content.copiedBtn : content.copyBtn}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}