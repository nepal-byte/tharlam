import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useContactInfoText } from '../../lib/contactInfoAndForm';
import { submitContactMessage } from '../../lib/contentDb';
import { executeRecaptcha } from '../../lib/recaptcha';

const subjectOptions = ['general', 'admission', 'programs', 'visit', 'other'];

export default function ContactInfoAndForm() {
  const { lang } = useLanguage();
  const content = useContactInfoText(lang);
  
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  // Honeypot (Batch B): bots fill every field; humans never see this one.
  const [website, setWebsite] = useState('');

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    if (website.trim()) {
      setSubmitError('Submission failed. Please try again.');
      return;
    }
    setSubmitting(true);
    setSubmitError('');
    const recaptchaToken = await executeRecaptcha('contact_form');
    if (!recaptchaToken) {
      setSubmitting(false);
      setSubmitError('Security check failed. Please reload the page and try again.');
      return;
    }
    const message = await submitContactMessage({ ...formData, locale: lang, recaptchaToken });
    setSubmitting(false);
    if (message) {
      setSubmitError(message);
      return;
    }
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <Section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12" lang={lang} style={fontStyle}>
        
        {/* Contact Information */}
        <div>
          <div className="eyebrow-row">
            <div className="eyebrow-rule" />
            <span className="eyebrow">
              {content.info.eyebrow}
            </span>
          </div>
          
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05] mb-8">
            {content.info.title}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            <div className="border-l-2 border-black pl-4">
              <MapPin size={20} className="mb-3" />
              <h3 className="font-display text-base md:text-lg font-bold mb-2">
                {content.info.addressTitle}
              </h3>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed whitespace-pre-line">
                {content.info.addressBody}
              </p>
            </div>

            <div className="border-l-2 border-black pl-4">
              <Phone size={20} className="mb-3" />
              <h3 className="font-display text-base md:text-lg font-bold mb-2">
                {content.info.phoneTitle}
              </h3>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                {content.info.phoneBody}
              </p>
            </div>

            <div className="border-l-2 border-black pl-4">
              <Mail size={20} className="mb-3" />
              <h3 className="font-display text-base md:text-lg font-bold mb-2">
                {content.info.emailTitle}
              </h3>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed break-all whitespace-pre-line">
                {content.info.emailBody}
              </p>
            </div>

            <div className="border-l-2 border-black pl-4">
              <Clock size={20} className="mb-3" />
              <h3 className="font-display text-base md:text-lg font-bold mb-2">
                {content.info.hoursTitle}
              </h3>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed whitespace-pre-line">
                {content.info.hoursBody}
              </p>
            </div>
          </div>
        </div>

        {/* Send Message Form */}
        <div>
          <div className="eyebrow-row">
            <div className="eyebrow-rule" />
            <span className="eyebrow">
              {content.form.eyebrow}
            </span>
          </div>
          
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[1.05] mb-8">
            {content.form.title}
          </h2>

          <div className="card-soft p-6 md:p-8">
            {isSubmitted && (
              <div className="alert alert-success mb-6">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-green-900 text-sm">
                    {content.form.successTitle}
                  </p>
                  <p className="text-xs text-green-700 mt-1">
                    {content.form.successBody}
                  </p>
                </div>
              </div>
            )}

            {submitError && (
              <div className="alert alert-danger mb-6">
                <p className="text-sm text-danger">{submitError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label htmlFor="contact-name" className="form-label">
                    {content.form.labels.name} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                    placeholder={content.form.placeholders.name}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="form-label">
                    {content.form.labels.email} *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-input"
                    placeholder={content.form.placeholders.email}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="form-label">
                  {content.form.labels.subject} *
                </label>
                <select
                  id="contact-subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="form-input"
                >
                  <option value="">{content.form.placeholders.subject}</option>
                  {subjectOptions.map((key) => (
                    <option key={key} value={key}>
                      {content.form.subjects[key] || key}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="form-label">
                  {content.form.labels.message} *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="form-input resize-none"
                  placeholder={content.form.placeholders.message}
                />
              </div>

              <button
                type="submit"
                className="group btn btn-primary w-full sm:w-auto"
                disabled={submitting}
              >
                {submitting ? 'Sending…' : content.form.btnSubmit}
                <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>

          </div>
        </div>
        
      </div>
    </Section>
  );
}