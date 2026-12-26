import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('placeholder') &&
    !supabaseUrl.includes('localhost'),
);

/**
 * Fallback UI shown instead of a blank page / import-time crash when the
 * Supabase env vars are missing (Batch D3). Importing this module never
 * throws; consumers that need the client check `supabaseConfigured` first
 * (see main.tsx) — `supabase` below is only safe to use when configured.
 */
export const supabaseConfigured = isConfigured;

export function ConfigErrorPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        fontFamily: 'system-ui, sans-serif',
        textAlign: 'center',
      }}
    >
      <div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Configuration error
        </h1>
        <p style={{ color: '#555' }}>
          This site is not configured yet. Please contact the site administrator.
        </p>
      </div>
    </div>
  );
}

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (null as unknown as ReturnType<typeof createClient>);
