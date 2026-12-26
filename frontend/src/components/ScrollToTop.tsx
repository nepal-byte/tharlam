import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      // FIXED: Max size is now w-12 (48px), no more giant 64px button on big screens
      className={`fixed bottom-24 right-6 lg:bottom-28 lg:right-8 z-50 w-10 h-10 md:w-12 md:h-12 bg-black text-white rounded-full shadow-lg hover:bg-neutral-800 hover:-translate-y-1 transition-all flex items-center justify-center ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      aria-label="Scroll to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
    >
      <ArrowUp size={20} className="w-5 h-5 md:w-6 md:h-6" />
    </button>
  );
}