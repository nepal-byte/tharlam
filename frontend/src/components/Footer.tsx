import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../i18n';
import { contactInfo } from '../contactInfo'; // Adjust path if needed

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-black text-white border-t border-neutral-800">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Column 1: Brand Text */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-xl md:text-2xl font-bold mb-4 text-white">
              {t('footer.brandLine1', 'Tharlam Manjushree')}
              <br />
              <span className="text-neutral-400 text-lg font-normal">
                {t('footer.brandLine2', 'Community School')}
              </span>
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              {t(
                'footer.description',
                'A Himalayan monastic school preserving Buddhist scholarship while educating young monks for the modern world. Rooted in wisdom, compassion, and academic excellence.'
              )}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 lg:col-start-7">
            <h4 className="text-sm font-semibold text-white mb-6">
              {t('footer.quickLinks', 'Quick Links')}
            </h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-sm text-neutral-400 hover:text-white transition-colors">{t('nav.about', 'About Us')}</Link></li>
              <li><Link to="/programs" className="text-sm text-neutral-400 hover:text-white transition-colors">{t('nav.programs', 'Programs')}</Link></li>
              <li><Link to="/admission" className="text-sm text-neutral-400 hover:text-white transition-colors">{t('nav.admission', 'Admission')}</Link></li>
              <li><Link to="/gallery" className="text-sm text-neutral-400 hover:text-white transition-colors">{t('nav.gallery', 'Gallery')}</Link></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-white mb-6">
              {t('footer.support', 'Support')}
            </h4>
            <ul className="space-y-4">
              <li><Link to="/donate" className="text-sm text-neutral-400 hover:text-white transition-colors">{t('nav.donate', 'Donate')}</Link></li>
              <li><Link to="/contact" className="text-sm text-neutral-400 hover:text-white transition-colors">{t('nav.contact', 'Contact')}</Link></li>
              <li><Link to="/students-districts" className="text-sm text-neutral-400 hover:text-white transition-colors">{t('nav.ourStudents', 'Our Students')}</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-white mb-6">
              {t('footer.contactTitle', 'Contact')}
            </h4>
            <ul className="space-y-4 text-sm text-neutral-400">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-neutral-500" />
                <span className="whitespace-pre-line">
                  {t('footer.address', contactInfo.address)}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-neutral-500" />
                <a href={contactInfo.emailHref} className="hover:text-white transition-colors break-all">
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-neutral-500" />
                <a href={contactInfo.phoneHref} className="hover:text-white transition-colors">
                  {contactInfo.phone}
                </a>
              </li>
            </ul>
          </div>
          
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 pt-8 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} {t('footer.copyright', 'Tharlam Manjushree Community School. All rights reserved.')}
          </p>
          <div className="flex gap-6 text-xs text-neutral-500">
            <Link to="/privacy" className="hover:text-white transition-colors">
              {t('footer.privacy', 'Privacy Policy')}
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              {t('footer.terms', 'Terms of Service')}
            </Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
}