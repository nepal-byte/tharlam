import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// contentDb imports ./supabase at load, which throws without env vars.
// Stub the Supabase client so fetchSingletonTranslations returns canned rows.
const maybeSingle = vi.fn();

vi.mock('./supabase', () => ({
  supabase: {
    from: () => ({
      select: () => ({
        eq: () => ({ maybeSingle }),
      }),
    }),
  },
}));

import {
  fetchSingletonTranslations,
  useSingletonImage,
  useSingletonText,
} from './contentDb';

type DemoText = { title: string; body: string; action?: string };

const defaults: Record<'en' | 'ne' | 'bo', DemoText> = {
  en: { title: 'Default title', body: 'Default body' },
  ne: { title: 'पूर्वनिर्धारित शीर्षक', body: 'पूर्वनिर्धारित विवरण' },
  bo: { title: 'འཛོད་སྒྲུབ', body: 'བརྗོད་བྱ' },
};

beforeEach(() => {
  maybeSingle.mockReset();
});

describe('fetchSingletonTranslations', () => {
  it('normalizes missing locales to empty objects', async () => {
    maybeSingle.mockResolvedValue({ data: { translations: { en: { title: 'Hi' } } }, error: null });
    const out = await fetchSingletonTranslations('home_hero');
    expect(out.en).toEqual({ title: 'Hi' });
    expect(out.ne).toEqual({});
    expect(out.bo).toEqual({});
  });

  it('null row yields all-empty locales', async () => {
    maybeSingle.mockResolvedValue({ data: null, error: null });
    const out = await fetchSingletonTranslations('home_hero');
    expect(out).toEqual({ en: {}, ne: {}, bo: {} });
  });
});

describe('useSingletonText overlay', () => {
  it('empty DB value falls back to the default', async () => {
    maybeSingle.mockResolvedValue({
      data: { translations: { en: { title: '', body: '' }, ne: {}, bo: {} } },
      error: null,
    });
    const { result } = renderHook(() => useSingletonText('home_hero', 'en', defaults));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.text).toEqual(defaults.en);
    expect(result.current.hasOverride).toBe(false);
  });

  it('non-empty DB value overrides the default, other fields fall back', async () => {
    maybeSingle.mockResolvedValue({
      data: { translations: { en: { title: 'School', body: '' }, ne: {}, bo: {} } },
      error: null,
    });
    const { result } = renderHook(() => useSingletonText('home_hero', 'en', defaults));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.text.title).toBe('School');
    expect(result.current.text.body).toBe(defaults.en.body);
    expect(result.current.hasOverride).toBe(true);
  });

  it('deep-overlays nested objects and preserves _shared elsewhere', async () => {
    type Nested = { hero: { title: string; sub: string }; footer: string };
    const nestedDefaults: Record<'en' | 'ne' | 'bo', Nested> = {
      en: { hero: { title: 'T', sub: 'S' }, footer: 'F' },
      ne: { hero: { title: 'नेT', sub: 'नेS' }, footer: 'नेF' },
      bo: { hero: { title: 'boT', sub: 'boS' }, footer: 'boF' },
    };
    maybeSingle.mockResolvedValue({
      data: {
        translations: {
          en: { hero: { title: 'New T', sub: '' } },
          ne: {},
          bo: {},
          _shared: { heroImage: 'https://example.com/hero.jpg' },
        },
      },
      error: null,
    });
    const { result } = renderHook(() => useSingletonText<Nested>('home_hero', 'en', nestedDefaults));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.text.hero.title).toBe('New T');
    expect(result.current.text.hero.sub).toBe('S');
    expect(result.current.text.footer).toBe('F');
  });

  it('uses the requested locale defaults', async () => {
    maybeSingle.mockResolvedValue({
      data: { translations: { en: {}, ne: {}, bo: {} } },
      error: null,
    });
    const { result } = renderHook(() => useSingletonText('home_hero', 'ne', defaults));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.text).toEqual(defaults.ne);
  });
});

describe('useSingletonImage (_shared)', () => {
  it('reads the image URL from _shared and ignores locale text', async () => {
    maybeSingle.mockResolvedValue({
      data: {
        translations: {
          en: { title: 'Not an image' },
          ne: {},
          bo: {},
          _shared: { heroImage: 'https://res.cloudinary.com/x/image.jpg' },
        },
      },
      error: null,
    });
    const { result } = renderHook(() => useSingletonImage('home_hero', 'heroImage'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.image).toBe('https://res.cloudinary.com/x/image.jpg');
  });

  it('null when _shared key is absent', async () => {
    maybeSingle.mockResolvedValue({
      data: { translations: { en: {}, ne: {}, bo: {} } },
      error: null,
    });
    const { result } = renderHook(() => useSingletonImage('home_hero', 'heroImage'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.image).toBeNull();
  });
});
