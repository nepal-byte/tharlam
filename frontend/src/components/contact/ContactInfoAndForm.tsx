import { useState, type FormEvent } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { MapPin, Phone, Mail, Clock, Send, Check, Trash2 } from 'lucide-react';
import Section from '../Section';
import { useLanguage } from '../../i18n';
import { useContactInfoText } from '../../lib/contactInfoAndForm';

const subjectOptions = ['general', 'admission', 'programs', 'visit', 'other'];

interface ContactMessage {
  id: string;
  submittedAt: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactInfoAndForm() {
  const { lang } = useLanguage();
  const content = useContactInfoText(lang);
  
  const [messages, setMessages] = useLocalStorage<ContactMessage[]>('tharlam-messages', []);
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newMessage: ContactMessage = {
      ...formData,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
    };
    setMessages(prev => [newMessage, ...prev]);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  const removeMessage = (id: string) => {
    setMessages(prev => prev.filter((m) => m.id !== id));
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

            <form onSubmit={handleSubmit} className="space-y-5">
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
              >
                {content.form.btnSubmit}
                <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>

            {messages.length > 0 && (
              <div className="mt-6 pt-6 border-t border-neutral-200">
                <p className="text-xs md:text-sm text-neutral-500 mb-3">
                  {messages.length} {content.form.messageCount}
                </p>
                <div className="space-y-3">
                  {messages.slice(0, 3).map((msg) => (
                    <div key={msg.id} className="card group p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-black truncate">
                            {content.form.subjects[msg.subject] || msg.subject}
                          </p>
                          <p className="text-xs text-neutral-500 mt-0.5 truncate">{msg.name} • {msg.email}</p>
                          <p className="text-xs text-neutral-400 mt-1">
                            {new Date(msg.submittedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          onClick={() => removeMessage(msg.id)}
                          className="opacity-100 sm:opacity-0 group-hover:opacity-100 p-1.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          aria-label={content.form.deleteMessage}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
      </div>
    </Section>
  );
}