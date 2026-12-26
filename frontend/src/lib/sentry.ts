import * as Sentry from '@sentry/react';

// Optional error monitoring. Without VITE_SENTRY_DSN the app runs exactly
// as before (local dev works with no Sentry account). With a DSN set in
// Vercel env, uncaught errors are reported from the ErrorBoundary below.
const dsn = import.meta.env.VITE_SENTRY_DSN as string | undefined;

export const sentryEnabled = Boolean(dsn);

if (dsn) {
  Sentry.init({
    dsn,
    environment: import.meta.env.MODE,
    tracesSampleRate: 0,
  });
}

export function captureException(error: Error, componentStack?: string | null): void {
  if (!sentryEnabled) return;
  Sentry.captureException(error, {
    contexts: componentStack ? { react: { componentStack } } : undefined,
  });
}
