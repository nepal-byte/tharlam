/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import en from './translations/en';
import ne from './translations/ne';
import bo from './translations/bo';

type Lang = 'en' | 'ne' | 'bo';
type Dictionary = Record<string, unknown>;

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, fallback?: string) => string;
  langs: Lang[];
}

const translations: Record<Lang, Dictionary> = { en, ne, bo };

const isLang = (value: string | null): value is Lang =>
  value === 'en' || value === 'ne' || value === 'bo';

const lookup = (dict: Dictionary, key: string): unknown =>
  key.split('.').reduce<unknown>((node, part) => {
    if (node === null || typeof node !== 'object') return undefined;
    return (node as Dictionary)[part];
  }, dict);

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem('tms-lang');
      return isLang(stored) ? stored : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('tms-lang', lang);
    } catch {
      /* no-op */
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => {
    const dict = translations[lang] ?? translations.en;
    const t = (key: string, fallback?: string): string => {
      const node = lookup(dict, key);
      if (typeof node === 'string') return node;
      const enNode = lookup(translations.en, key);
      if (typeof enNode === 'string') return enNode;
      return fallback ?? key;
    };
    return { lang, setLang, t, langs: ['en', 'ne', 'bo'] };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
