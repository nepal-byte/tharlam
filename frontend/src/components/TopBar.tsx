import { Mail, Phone, Facebook, Youtube, Instagram } from 'lucide-react';
import { contactInfo } from '../contactInfo';

export default function TopBar() {
  return (
    <div className="bg-black text-white h-8 fixed top-0 left-0 right-0 z-[60] hidden md:block">
      {/* Matched the container padding to the Navbar */}
      <div className="max-w-[1600px] h-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        
        {/* Matched the text sizing */}
        <div className="h-full flex items-center justify-between text-[11px] md:text-xs">
          
          {/* Left Side - Contact Info */}
          <div className="flex items-center gap-4 md:gap-6">
            <a
              href={contactInfo.emailHref}
              className="flex items-center gap-1.5 hover:text-neutral-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>{contactInfo.email}</span>
            </a>
            
            <a
              href={contactInfo.phoneHref}
              className="flex items-center gap-1.5 hover:text-neutral-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>{contactInfo.phone}</span>
            </a>
          </div>

          {/* Right Side - Social Media */}
          <div className="flex items-center gap-3 md:gap-4">
            <a
              href="https://www.facebook.com/tharlamacademy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-300 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </a>
            <a
              href="https://youtube.com/@tharlammedia"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-300 transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </a>
            <a
              href="https://www.instagram.com/tharlamacademy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-300 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </a>
          </div>
          
        </div>
      </div>
    </div>
  );
}