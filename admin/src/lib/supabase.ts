import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (
  !supabaseUrl ||
  !supabaseAnonKey ||
  supabaseUrl.includes('placeholder') ||
  supabaseUrl.includes('localhost')
) {
  throw new Error(
    'Missing/invalid Supabase env vars: set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY for this environment (see README deployment section).',
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
