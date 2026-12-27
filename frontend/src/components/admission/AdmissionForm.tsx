import { useState } from 'react';
import { ArrowUpRight, Check, Plus, Minus } from 'lucide-react';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useAdmissionFormText } from '../../lib/admissionForm';
import { submitAdmissionApplication } from '../../lib/contentDb';
import { executeRecaptcha } from '../../lib/recaptcha';

const gradeOptions = ['prePrimary', 'primary', 'secondary'];

export default function AdmissionForm() {
  const { lang } = useLanguage();
  const content = useAdmissionFormText(lang);
  
  const [formData, setFormData] = useState({
    studentName: '', age: '', grade: '', parentName: '', email: '', phone: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  // Honeypot (Batch B): bots fill every field; humans never see this one.
  const [website, setWebsite] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (website.trim()) {
      setSubmitError('Submission failed. Please try again.');
      return;
    }
    setSubmitting(true);
    setSubmitError('');
    const recaptchaToken = await executeRecaptcha('admission_form');
    if (!recaptchaToken) {
      setSubmitting(false);
      setSubmitError('Security check failed. Please reload the page and try again.');
      return;
    }
    const message = await submitAdmissionApplication({ ...formData, locale: lang, recaptchaToken });
    setSubmitting(false);
    if (message) {
      setSubmitError(message);
      return;
    }
    setFormData({ studentName: '', age: '', grade: '', parentName: '', email: '', phone: '' });
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <Section>
      <div lang={lang} style={fontStyle} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Application Form Left Side */}
        <div className="lg:col-span-8">
          <div className="eyebrow-row">
            <div className="eyebrow-rule" />
            <span className="eyebrow">
              {content.eyebrow}
            </span>
          </div>
          
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05] mb-8">
            {content.title}
          </h2>

          <div className="card-soft p-6 md:p-8 lg:p-10">
            {isSubmitted && (
              <div className="alert alert-success mb-8">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-green-900 text-sm">
                    {content.successTitle}
                  </p>
                  <p className="text-xs text-green-700 mt-1">
                    {content.successBody}
                  </p>
                </div>
              </div>
            )}

            {submitError && (
              <div className="alert alert-danger mb-8">
                <p className="text-sm text-danger">{submitError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot: visually hidden and skipped by keyboard; only bots fill it. */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: 'none' }}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="admission-studentName" className="form-label">
                    {content.formLabels.studentName} *
                  </label>
                  <input
                    id="admission-studentName"
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    className="form-input"
                    placeholder={content.formPlaceholders.studentName}
                  />
                </div>
                <div>
                  <label htmlFor="admission-age" className="form-label">
                    {content.formLabels.age} *
                  </label>
                  <input
                    id="admission-age"
                    type="number"
                    required
                    min="5"
                    max="19"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="form-input"
                    placeholder={content.formPlaceholders.age}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="admission-grade" className="form-label">
                    {content.formLabels.grade} *
                  </label>
                  <select
                    id="admission-grade"
                    required
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    className="form-input"
                  >
                    <option value="">{content.formPlaceholders.grade}</option>
                    {gradeOptions.map((gradeKey) => (
                      <option key={gradeKey} value={gradeKey}>
                        {content.grades[gradeKey as keyof typeof content.grades]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="admission-parentName" className="form-label">
                    {content.formLabels.parentName} *
                  </label>
                  <input
                    id="admission-parentName"
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className="form-input"
                    placeholder={content.formPlaceholders.parentName}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="admission-email" className="form-label">
                    {content.formLabels.email} *
                  </label>
                  <input
                    id="admission-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-input"
                    placeholder={content.formPlaceholders.email}
                  />
                </div>
                <div>
                  <label htmlFor="admission-phone" className="form-label">
                    {content.formLabels.phone} *
                  </label>
                  <input
                    id="admission-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="form-input"
                    placeholder={content.formPlaceholders.phone}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group btn btn-primary w-full sm:w-auto"
                disabled={submitting}
              >
                {submitting ? 'Submitting…' : content.btnSubmit}
                <ArrowUpRight size={18} className="w-4 h-4 md:w-[18px] md:h-[18px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Right Side */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h3 className="font-display text-xl md:text-2xl font-bold mb-6">
              {content.faqTitle}
            </h3>
            <div className="space-y-0">
              {content.faqItems.map((item, index) => {
                // Start border logic from original code
                const isFirst = index === 0;
                const showBorder = index !== 1; // Original code skipped border on 2nd item
                
                return (
                  <div key={index} className={`py-4 ${!isFirst && showBorder ? 'border-t border-neutral-200' : ''}`}>
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full flex items-start justify-between gap-3 text-left"
                      aria-expanded={openFaq === index}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <span className="font-semibold text-sm md:text-base text-neutral-900">{item.q}</span>
                      <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center mt-0.5">
                        {openFaq === index ? (
                          <Minus size={16} className="text-black" />
                        ) : (
                          <Plus size={16} className="text-neutral-400" />
                        )}
                      </div>
                    </button>
                    <div
                      id={`faq-answer-${index}`}
                      className={`overflow-hidden transition-all duration-300 ${openFaq === index ? 'max-h-56 mt-2' : 'max-h-0'}`}
                    >
                      <p className="text-neutral-600 text-sm leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
      </div>
    </Section>
  );
}