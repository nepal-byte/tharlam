import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, ChevronDown, Globe } from 'lucide-react';
import MobileMenu from './MobileMenu';
import { useLanguage } from '../i18n'; 

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    const closeDropdowns = () => {
      setIsAboutOpen(false);
      setIsLangOpen(false);
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('click', closeDropdowns);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', closeDropdowns);
    };
  }, []);

  useEffect(() => {
    setIsAboutOpen(false);
    setIsLangOpen(false);
    setIsMenuOpen(false); 
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;
  const isAboutActive = ['/about', '/programs', '/students-districts', '/gallery'].includes(
    location.pathname,
  );

  const closeAllMenus = () => {
    setIsAboutOpen(false);
    setIsLangOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 md:top-7 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled 
            ? 'bg-white/90 backdrop-blur-md border-neutral-200 shadow-sm' 
            : 'bg-white border-transparent'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          
          <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-14 md:h-16' : 'h-16 md:h-[72px]'}`}>
            
            {/* Logo Section */}
            <Link to="/" onClick={closeAllMenus} className="flex items-center gap-2.5 group py-1">
              <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 group-hover:scale-105 transition-transform flex items-center justify-center">
                <img 
                  src="/private-images/logo.png" 
                  alt={t('nav.logoAlt', 'Tharlam Logo')} 
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="block mt-0.5">
                <div className="font-display text-sm md:text-base font-bold leading-tight">
                  {t('nav.brandLine1', 'Tharlam Manjushree')}
                </div>
                <div className="text-[9px] md:text-[10px] text-neutral-500 leading-tight">
                  {t('nav.brandLine2', 'Community School')}
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-5">
              <Link to="/" onClick={closeAllMenus} className={`nav-link ${isActive('/') ? 'nav-link-active' : ''}`}>
                {t('nav.home', 'Home')}
              </Link>
              
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <button 
                  onClick={() => { setIsAboutOpen(!isAboutOpen); setIsLangOpen(false); }}
                  className={`nav-link flex items-center gap-1 ${isAboutActive ? 'nav-link-active' : ''}`}
                >
                  {t('nav.about', 'About')}
                  <ChevronDown size={14} className={`transition-transform duration-300 ${isAboutOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isAboutOpen && (
                  <div className="absolute top-full left-0 mt-4 w-48 bg-white border border-neutral-200 rounded-xl shadow-lg py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    <Link to="/about" onClick={closeAllMenus} className="block px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-black">{t('nav.ourStory', 'Our Story')}</Link>
                    <Link to="/programs" onClick={closeAllMenus} className="block px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-black">{t('nav.programs', 'Programs')}</Link>
                    <Link to="/students-districts" onClick={closeAllMenus} className="block px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-black">{t('nav.ourStudents', 'Our Students')}</Link>
                    <Link to="/gallery" onClick={closeAllMenus} className="block px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-black">{t('nav.gallery', 'Gallery')}</Link>
                  </div>
                )}
              </div>

              {/* FIXED: News & Updates link now has the exact same styling as other links */}
              <Link to="/posts" onClick={closeAllMenus} className={`nav-link ${isActive('/posts') ? 'nav-link-active' : ''}`}>
                {t('nav.posts', 'News')}
              </Link>

              <Link to="/admission" onClick={closeAllMenus} className={`nav-link ${isActive('/admission') ? 'nav-link-active' : ''}`}>
                {t('nav.admission', 'Admission')}
              </Link>
              <Link to="/donate" onClick={closeAllMenus} className={`nav-link ${isActive('/donate') ? 'nav-link-active' : ''}`}>
                {t('nav.donate', 'Donate')}
              </Link>
              <Link to="/contact" onClick={closeAllMenus} className={`nav-link ${isActive('/contact') ? 'nav-link-active' : ''}`}>
                {t('nav.contact', 'Contact')}
              </Link>
              
              {/* FIXED: Calendar link now points to the public page */}
              <Link to="/calendar" onClick={closeAllMenus} className={`nav-link ${isActive('/calendar') ? 'nav-link-active' : ''}`}>
                {t('nav.calendar', 'Calendar')}
              </Link>

              <div className="relative ml-2" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => { setIsLangOpen(!isLangOpen); setIsAboutOpen(false); }}
                  className="nav-pill"
                >
                  <Globe size={14} />
                  {lang === 'en' ? t('nav.langEnShort', 'EN') : lang === 'ne' ? t('nav.langNeShort', 'NE') : t('nav.langBoShort', 'BO')}
                  <ChevronDown size={12} className={`transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
                </button>

                {isLangOpen && (
                  <div className="absolute top-full right-0 mt-4 w-32 bg-white border border-neutral-200 rounded-xl shadow-lg py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    <button onClick={() => { setLang('en'); closeAllMenus(); }} className="block w-full text-left px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-black">{t('nav.langEn', 'English')}</button>
                    <button onClick={() => { setLang('ne'); closeAllMenus(); }} className="block w-full text-left px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-black">{t('nav.langNe', 'Nepali')}</button>
                    <button onClick={() => { setLang('bo'); closeAllMenus(); }} className="block w-full text-left px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-black">{t('nav.langBo', 'Tibetan')}</button>
                  </div>
                )}
              </div>

              <a
                href="/admin/"
                onClick={closeAllMenus}
                className="btn btn-primary btn-sm ml-1"
              >
                {t('nav.admin', 'Admin')}
              </a>
            </div>

            {/* Mobile Right Side */}
            <div className="flex items-center gap-2 lg:hidden">
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="nav-pill uppercase"
                >
                  <Globe size={12} />
                  {lang === 'en' ? t('nav.langEnShort', 'EN') : lang === 'ne' ? t('nav.langNeShort', 'NE') : t('nav.langBoShort', 'BO')}
                </button>
                {isLangOpen && (
                  <div className="absolute top-full right-0 mt-2 w-32 bg-white border border-neutral-200 rounded-xl shadow-lg py-2">
                    <button onClick={() => { setLang('en'); closeAllMenus(); }} className="block w-full text-left px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50">{t('nav.langEn', 'English')}</button>
                    <button onClick={() => { setLang('ne'); closeAllMenus(); }} className="block w-full text-left px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50">{t('nav.langNe', 'Nepali')}</button>
                    <button onClick={() => { setLang('bo'); closeAllMenus(); }} className="block w-full text-left px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50">{t('nav.langBo', 'Tibetan')}</button>
                  </div>
                )}
              </div>

              <button
                className="p-2 -mr-1 md:-mr-2 text-neutral-700 hover:text-black"
                onClick={() => setIsMenuOpen(true)}
                aria-label={t('nav.openMenu', 'Open menu')}
              >
                <Menu size={20} className="md:w-6 md:h-6" />
              </button>
            </div>
            
          </div>
        </div>
      </nav>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}