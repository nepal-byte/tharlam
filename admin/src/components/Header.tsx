import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../theme';
import { useSchoolSettings } from '../lib/contentDb';import { logout } from '../lib/auth';
import {
  ChevronDown,
  Globe,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  User,
  X,
} from 'lucide-react';
import GlobalSearch from './GlobalSearch';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export default function Header({ sidebarOpen, setSidebarOpen }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const settings = useSchoolSettings();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const adminName =
    settings.adminFirstName && settings.adminLastName
      ? `${settings.adminFirstName} ${settings.adminLastName}`
      : 'Admin User';
  const adminDesignation = settings.adminDesignation || 'Administrator';
  const adminInitials =
    settings.adminFirstName && settings.adminLastName
      ? `${settings.adminFirstName[0]}${settings.adminLastName[0]}`.toUpperCase()
      : 'AU';
  const schoolInitials =
    settings.schoolName
      .split(/\s+/)
      .filter(Boolean)
      .map(word => word[0])
      .join('')
      .slice(0, 3)
      .toUpperCase() || 'TMS';

  useEffect(() => {
    setDropdownOpen(false);
    setMobileSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/login', {
      replace: true,
      state: { from: location.pathname + location.search },
    });
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard';
      case '/students': return 'Students';
      case '/create-post': return 'Create Post';
      case '/posts': return 'Posts';
      case '/manage-content': return 'Manage Content';
      case '/calendar': return 'Calendar';
      case '/settings': return 'Settings';
      default: return '';
    }
  };

  return (
    <header className="sticky top-0 z-40 flex w-full flex-col border-b border-border bg-white dark:border-graydark dark:bg-boxdark">
      <div className="flex flex-grow items-center justify-between px-4 py-4 md:px-6 2xl:px-11">
        <div className="flex items-center gap-2 sm:gap-4 lg:hidden">
          <button
            className="z-50 block subcard bg-white p-2 shadow-sm dark:border-graydark dark:bg-boxdark lg:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>

          <Link to="/" className="flex items-center gap-2 lg:hidden">
            <span className="text-lg font-bold text-black dark:text-white">{schoolInitials}</span>
          </Link>
        </div>

        <div className="mx-4 hidden max-w-md flex-1 sm:block">
          <GlobalSearch />
        </div>

        <div className="flex items-center gap-2 2xl:gap-7 sm:gap-3">
          <span className="text-sm font-medium text-black dark:text-white lg:hidden">
            {getPageTitle()}
          </span>

          <button
            onClick={() => setMobileSearchOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-bodydark transition-colors hover:bg-gray-100 hover:text-primary dark:hover:bg-boxdark-2 sm:hidden"
            title="Search"
            aria-label="Toggle search"
          >
            {mobileSearchOpen ? <X size={20} strokeWidth={1.75} /> : <Search size={20} strokeWidth={1.75} />}
          </button>

          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-bodydark transition-colors hover:bg-gray-100 hover:text-primary dark:hover:bg-boxdark-2"
            title="Visit School Website"
          >
            <Globe size={20} strokeWidth={1.75} />
          </a>

          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-bodydark transition-colors hover:bg-gray-100 hover:text-primary dark:hover:bg-boxdark-2"
            title="Toggle Theme"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} strokeWidth={1.75} /> : <Moon size={20} strokeWidth={1.75} />}
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((open) => !open)}
              className="flex items-center gap-3"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
            >
              <span className="hidden text-right lg:block">
                <span className="block text-sm font-semibold text-black dark:text-white">{adminName}</span>
                <span className="block text-xs text-body">{adminDesignation}</span>
              </span>
              {settings.profilePhoto ? (
                <img
                  src={settings.profilePhoto}
                  alt={adminName}
                  className="h-10 w-10 subcard object-cover shadow-md dark:border-graydark"
                />
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand to-brand-dark text-sm font-bold text-white shadow-md">
                  {adminInitials}
                </span>
              )}
              <ChevronDown
                size={16}
                strokeWidth={1.75}
                className={`hidden text-bodydark transition-transform sm:block ${dropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 z-50 mt-2 w-56 subcard bg-white shadow-xl dark:border-graydark dark:bg-boxdark">
                <div className="border-b border-border px-5 py-4 dark:border-graydark">
                  <p className="text-sm font-semibold text-black dark:text-white">{adminName}</p>
                  <p className="mt-0.5 text-xs text-body">{adminDesignation}</p>
                </div>
                <ul className="py-2">
                  <li>
                    <Link
                      to="/settings"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-5 py-3 text-sm text-black hover:bg-gray-50 dark:text-white dark:hover:bg-boxdark-2"
                    >
                      <Settings size={16} strokeWidth={1.75} className="text-bodydark" />
                      <span>Settings</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/settings"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-5 py-3 text-sm text-black hover:bg-gray-50 dark:text-white dark:hover:bg-boxdark-2"
                    >
                      <User size={16} strokeWidth={1.75} className="text-bodydark" />
                      <span>My Profile</span>
                    </Link>
                  </li>
                  <hr className="my-2 border-border dark:border-graydark" />
                  <li>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-5 py-3 text-sm text-danger hover:bg-gray-50 dark:hover:bg-boxdark-2"
                    >
                      <LogOut size={16} strokeWidth={1.75} />
                      <span>Log Out</span>
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="w-full border-t border-border px-4 py-3 dark:border-graydark sm:hidden">
          <GlobalSearch onNavigate={() => setMobileSearchOpen(false)} autoFocus />
        </div>
      )}
    </header>
  );
}
