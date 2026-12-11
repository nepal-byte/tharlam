// Pass 7: Supabase-backed via contentDb (see ../lib/contentDb.ts). Shared re-exports kept for types/defaults.
export * from '../../../shared/homeFoundation';
import { useSingletonImage, useSingletonLocale } from './contentDb';
import type { ContentLang, FoundationText } from '../../../shared/homeFoundation';

export function useHomeFoundationImage(): string | null {
  return useSingletonImage('home_foundation', 'homeFoundationImage');
}

export function useHomeFoundationOverrides(lang: ContentLang): Partial<FoundationText> {
  return useSingletonLocale<FoundationText>('home_foundation', lang);
}
