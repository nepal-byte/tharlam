import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { useLanguage } from '../i18n'; // Adjust path if needed

// Map URL paths to translation keys
const pathNameKeys: Record<string, string> = {
  '/': 'nav.home',
  '/about': 'nav.about',
  '/programs': 'nav.programs',
  '/admission': 'nav.admission',
  '/gallery': 'nav.gallery',
  '/donate': 'nav.donate',
  '/contact': 'nav.contact',
  '/students-districts': 'nav.ourStudents',
  '/privacy': 'footer.privacy',
  '/terms': 'footer.terms',
};

export default function Breadcrumb() {
  const { t } = useLanguage();
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);

  if (location.pathname === '/') return null;

  return (
    <div className="relative h-24 sm:h-32 md:h-40 overflow-hidden mt-16 md:mt-[100px] lg:mt-28">
      
      {/* REAL PHOTO BACKGROUND */}
      <img 
        src="/private-images/breadcrumb-bg.JPG" 
        alt="Page Background" 
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="relative z-10 h-full flex items-end pb-4 md:pb-6">
        <div className="max-w-[1600px] mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-10">
          
          <nav className="flex items-center gap-2 text-xs md:text-sm text-white/70 flex-wrap">
            <Link to="/" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Home size={14} className="md:w-4 md:h-4" />
              <span>{t('nav.home', 'Home')}</span>
            </Link>
            
            {pathSegments.map((segment, index) => {
              const path = `/${pathSegments.slice(0, index + 1).join('/')}`;
              // Look up the translation key, fallback to a capitalized version of the URL segment
              const fallbackName = segment.charAt(0).toUpperCase() + segment.slice(1);
              const name = pathNameKeys[path] ? t(pathNameKeys[path], fallbackName) : fallbackName;
              
              const isLast = index === pathSegments.length - 1;

              return (
                <span key={path} className="flex items-center gap-2">
                  <ChevronRight size={14} className="md:w-4 md:h-4 text-white/40" />
                  {isLast ? (
                    <span className="text-white font-medium" aria-current="page">{name}</span>
                  ) : (
                    <Link to={path} className="hover:text-white transition-colors">
                      {name}
                    </Link>
                  )}
                </span>
              );
            })}
          </nav>
          
        </div>
      </div>
    </div>
  );
}