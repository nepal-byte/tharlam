/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

type Lang = 'en' | 'ne' | 'bo';
type Dictionary = Record<string, unknown>;

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, fallback?: string) => string;
  langs: Lang[];
}

// Lazy per-language dictionaries: only the active language (plus English as
// the fallback) is downloaded; the other two load on switch. Dynamic
// import() keeps en/ne/bo out of the main bundle.
const loaders: Record<Lang, () => Promise<{ default: Dictionary }>> = {
  en: () => import('./translations/en'),
  ne: () => import('./translations/ne'),
  bo: () => import('./translations/bo'),
};

const cache = new Map<Lang, Dictionary>();

function loadDictionary(lang: Lang): Promise<Dictionary> {
  const cached = cache.get(lang);
  if (cached) return Promise.resolve(cached);
  return loaders[lang]().then((mod) => {
    const dict = (mod.default ?? {}) as Dictionary;
    cache.set(lang, dict);
    return dict;
  });
}

const isLang = (value: string | null): value is Lang =>
  value === 'en' || value === 'ne' || value === 'bo';

const lookup = (dict: Dictionary, key: string): unknown =>
  key.split('.').reduce<unknown>((node, part) => {
    if (typeof node !== 'object' || node === null) return undefined;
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

  // dicts[lang] once loaded; English dictionary is loaded alongside as fallback.
  const [dicts, setDicts] = useState<Partial<Record<Lang, Dictionary>>>({});

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('tms-lang', lang);
    } catch {
      /* no-op */
    }
  }, [lang]);

  useEffect(() => {
    let cancelled = false;
    const needed: Lang[] = lang === 'en' ? ['en'] : [lang, 'en'];
    Promise.all(needed.map((l) => loadDictionary(l).then((d) => [l, d] as const)))
      .then((entries) => {
        if (cancelled) return;
        setDicts((prev) => {
          const next = { ...prev };
          for (const [l, d] of entries) next[l] = d;
          return next;
        });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => {
    const dict = dicts[lang] ?? dicts.en ?? {};
    const enDict = dicts.en ?? {};
    const t = (key: string, fallback?: string): string => {
      const node = lookup(dict, key);
      if (typeof node === 'string') return node;
      const enNode = lookup(enDict, key);
      if (typeof enNode === 'string') return enNode;
      return fallback ?? key;
    };
    return { lang, setLang, t, langs: ['en', 'ne', 'bo'] };
  }, [lang, dicts]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
