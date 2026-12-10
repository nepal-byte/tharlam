import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { contactInfo } from '../contactInfo';
import { useLanguage } from '../i18n';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const links = [
  { to: '/', labelKey: 'nav.home', label: 'Home' },
  { to: '/about', labelKey: 'nav.about', label: 'About' },
  { to: '/programs', labelKey: 'nav.programs', label: 'Programs' },
  { to: '/admission', labelKey: 'nav.admission', label: 'Admission' },
  { to: '/gallery', labelKey: 'nav.gallery', label: 'Gallery' },
  { to: '/posts', labelKey: 'nav.posts', label: 'News & Updates' },
  { to: '/donate', labelKey: 'nav.donate', label: 'Donate' },
  { to: '/contact', labelKey: 'nav.contact', label: 'Contact' },
  { to: '/students-districts', labelKey: 'nav.ourStudents', label: 'Our Students' },
  { to: '/calendar', labelKey: 'nav.calendar', label: 'Calendar' },
  { to: '/admin/', href: '/admin/', labelKey: 'nav.admin', label: 'Admin' },
];

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { t } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (panelRef.current) panelRef.current.inert = !isOpen;
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        aria-label={t('nav.closeMenu', 'Close menu')}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div
        ref={panelRef}
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 bottom-0 w-full sm:max-w-sm bg-white z-[70] flex flex-col transform transition-transform duration-300 ease-out lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-neutral-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 shrink-0 flex items-center justify-center">
              <img
                src="/private-images/logo.png"
                alt={t('nav.logoAlt', 'Tharlam Logo')}
                className="w-full h-full object-contain"
              />
            </div>

            <div>
              <div className="font-display text-sm font-bold leading-tight">
                {t('nav.brandLine1', 'Tharlam Manjushree')}
              </div>
              <div className="text-[10px] text-neutral-500 mt-0.5">
                {t('nav.brandLine2', 'Community School')}
              </div>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-full transition-colors text-neutral-600 hover:text-black"
            aria-label={t('nav.closeMenu', 'Close menu')}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-5 py-2">
          <div className="flex flex-col">
            {links.map((link) => {
              const className = "text-base font-medium py-4 border-b border-neutral-100 text-neutral-800 hover:text-black hover:pl-1 transition-all";
              return link.href ? (
                <a key={link.to} href={link.href} className={className} onClick={onClose}>
                  {t(link.labelKey, link.label)}
                </a>
              ) : (
                <Link key={link.to} to={link.to} className={className} onClick={onClose}>
                  {t(link.labelKey, link.label)}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer Info */}
        <div className="p-5 border-t border-neutral-200 bg-neutral-50">
          <div className="text-xs sm:text-sm text-neutral-600 space-y-1.5">
            <p className="font-semibold text-black mb-2">{t('contact.info.eyebrow', 'Contact Us')}</p>
            <a href={contactInfo.phoneHref} className="block hover:text-black transition-colors">{contactInfo.phone}</a>
            <a href={contactInfo.emailHref} className="block hover:text-black transition-colors break-all">{contactInfo.email}</a>
          </div>
        </div>
      </div>
    </>
  );
}