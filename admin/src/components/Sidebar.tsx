import { Link, useLocation } from 'react-router-dom';
import { useSchoolSettings } from '../lib/contentDb';
import {
  LayoutDashboard,
  Users,
  PenSquare,
  FolderOpen,
  Calendar,
  Settings,
  GraduationCap,
  FileText,
} from 'lucide-react';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const menuItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Students', path: '/students', icon: Users },
  { label: 'Create Post', path: '/create-post', icon: PenSquare },
  { label: 'Posts', path: '/posts', icon: FileText },
  { label: 'Manage Content', path: '/manage-content', icon: FolderOpen },
  { label: 'Calendar', path: '/calendar', icon: Calendar },
];

export default function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const location = useLocation();
  const settings = useSchoolSettings();

  return (
    <aside
      className={`
        fixed left-0 top-0 z-50 flex h-screen w-72 flex-col overflow-y-auto bg-white dark:bg-boxdark border-r border-border dark:border-graydark
        duration-300 ease-linear lg:static lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between gap-2 px-6 py-5.5 lg:py-6.5 border-b border-border dark:border-graydark">
        <Link to="/" className="flex items-center gap-3 px-2 min-w-0">
          {settings.profilePhoto ? (
            <img
              src={settings.profilePhoto}
              alt={settings.schoolName}
              className="h-10 w-10 shrink-0 rounded-lg object-cover shadow-lg"
            />
          ) : (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand text-white shadow-lg">
              <GraduationCap size={22} strokeWidth={1.75} />
            </div>
          )}
          <div className="min-w-0">
            <span className="block truncate text-sm font-bold text-black dark:text-white leading-tight">{settings.schoolName}</span>
            <span className="block text-[10px] text-body leading-tight">Admin Portal</span>
          </div>
        </Link>
        <button
          className="block lg:hidden text-black dark:text-white text-xl"
          onClick={() => setSidebarOpen(false)}
        >
          ✕
        </button>
      </div>

      {/* Sidebar Menu */}
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar flex-1">
        <nav className="mt-2 px-4 py-4 lg:mt-4 lg:px-6">
          <div>
            <h3 className="mb-4 ml-4 text-xs font-semibold text-body uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="mb-6 flex flex-col gap-1.5">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`
                        group relative flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium
                        transition-all duration-200
                        ${isActive
                          ? 'bg-brand text-white shadow-sm'
                          : 'text-body hover:bg-gray dark:hover:bg-boxdark-2 hover:text-black dark:hover:text-white'
                        }
                      `}
                    >
                      <Icon size={18} strokeWidth={isActive ? 2 : 1.75} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Others section */}
          <div>
            <h3 className="mb-4 ml-4 text-xs font-semibold text-body uppercase tracking-wider">
              System
            </h3>
            <ul className="mb-6 flex flex-col gap-1.5">
              <li>
                <Link
                  to="/settings"
                  onClick={() => setSidebarOpen(false)}
                  aria-current={location.pathname === '/settings' ? 'page' : undefined}
                  className={`
                    group relative flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 w-full text-left
                    ${location.pathname === '/settings'
                      ? 'bg-brand text-white shadow-sm'
                      : 'text-body hover:bg-gray dark:hover:bg-boxdark-2 hover:text-black dark:hover:text-white'}
                  `}
                >
                  <Settings size={18} strokeWidth={location.pathname === '/settings' ? 2 : 1.75} />
                  <span>Settings</span>
                </Link>
              </li>
            </ul>
          </div>

        </nav>
      </div>
    </aside>
  );
}
