import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ThemeProvider } from './theme';
import App from './App';
import './index.css';
import './lib/sentry'; // initializes Sentry only when VITE_SENTRY_DSN is set
import { supabaseConfigured, ConfigErrorPage } from './lib/supabase';

createRoot(document.getElementById('root')!).render(
  supabaseConfigured ? (
    <StrictMode>
      <HashRouter>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </HashRouter>
    </StrictMode>
  ) : (
    <ConfigErrorPage />
  ),
);
