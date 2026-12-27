// reCAPTCHA v3 client helper (site key only — the secret key lives solely
// in the verify-recaptcha Edge Function).
//
// executeRecaptcha(action) lazily injects Google's api.js (once, shared
// across calls) and returns a fresh token for the given action, or null if
// the site key is missing, the script fails to load, or execution errors —
// callers must treat null as "do not submit".

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined;

interface Grecaptcha {
  ready: (cb: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

let loadPromise: Promise<boolean> | null = null;

function loadRecaptchaScript(): Promise<boolean> {
  if (!SITE_KEY) return Promise.resolve(false);
  if (window.grecaptcha) return Promise.resolve(true);
  if (!loadPromise) {
    loadPromise = new Promise<boolean>((resolve) => {
      const script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(SITE_KEY)}`;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(true);
      script.onerror = () => {
        loadPromise = null; // allow a later retry
        resolve(false);
      };
      document.head.appendChild(script);
    });
  }
  return loadPromise;
}

export async function executeRecaptcha(action: string): Promise<string | null> {
  if (!SITE_KEY) return null;
  try {
    const loaded = await loadRecaptchaScript();
    if (!loaded || !window.grecaptcha) return null;
    const token = await window.grecaptcha.execute(SITE_KEY, { action });
    return typeof token === 'string' && token ? token : null;
  } catch {
    return null;
  }
}
