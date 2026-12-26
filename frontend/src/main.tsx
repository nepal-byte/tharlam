import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { LanguageProvider } from "./i18n";
import "./lib/sentry"; // initializes Sentry only when VITE_SENTRY_DSN is set
import { supabaseConfigured, ConfigErrorPage } from "./lib/supabase";

ReactDOM.createRoot(document.getElementById("root")!).render(
  supabaseConfigured ? (
    <React.StrictMode>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </React.StrictMode>
  ) : (
    <ConfigErrorPage />
  ),
);