import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Vitest/Vite root must be the repo root so files under ../shared are
  // inside the project. Without this, `include: ['../shared/**']` silently
  // collects nothing on Linux CI (Windows tolerates it via fs.allow).
  root: fileURLToPath(new URL('..', import.meta.url)),
  server: {
    fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] },
  },
  resolve: {
    // Bare imports from frontend/src and shared/ must resolve against this
    // app's node_modules now that root is the repo root.
    alias: [
      {
        find: 'dompurify',
        replacement: fileURLToPath(new URL('./node_modules/dompurify/dist/purify.cjs.js', import.meta.url)),
      },
      {
        find: 'react',
        replacement: fileURLToPath(new URL('./node_modules/react/index.js', import.meta.url)),
      },
      {
        find: /^react-dom$/,
        replacement: fileURLToPath(new URL('./node_modules/react-dom/index.js', import.meta.url)),
      },
      {
        find: /^react-dom\//,
        replacement: fileURLToPath(new URL('./node_modules/react-dom/', import.meta.url)),
      },
      {
        find: '@supabase/supabase-js',
        replacement: fileURLToPath(new URL('./node_modules/@supabase/supabase-js/dist/index.mjs', import.meta.url)),
      },
    ],
  },
  test: {
    environment: 'jsdom',
    include: ['frontend/src/**/*.test.{ts,tsx}', 'shared/**/*.test.ts'],
    // Fail loudly if collection finds nothing (e.g. a future root/include
    // regression) instead of silently reporting "0 tests".
    passWithNoTests: false,
  },
});
