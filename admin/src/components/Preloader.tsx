import { useState, useEffect } from 'react';
import { GraduationCap } from 'lucide-react';
import { useSchoolSettings } from '../lib/contentDb';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const settings = useSchoolSettings();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white dark:bg-boxdark-2">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-graydark" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />
        </div>
        <div className="flex items-center gap-2 px-4">
          <GraduationCap size={24} strokeWidth={1.75} className="shrink-0 text-primary" />
          <span className="truncate text-xl font-bold text-black dark:text-white">{settings.schoolName}</span>
        </div>
        <p className="text-sm text-body">Loading admin portal...</p>
      </div>
    </div>
  );
}
