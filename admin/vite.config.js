import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

function htmlUtf8Charset() {
  const install = (server) => {
    server.middlewares.use((req, res, next) => {
      const setHeader = res.setHeader;
      res.setHeader = function (name, value) {
        if (
          String(name).toLowerCase() === "content-type" &&
          typeof value === "string" &&
          value.startsWith("text/html") &&
          !/charset=/i.test(value)
        ) {
          value += "; charset=utf-8";
        }
        return setHeader.call(this, name, value);
      };
      next();
    });
  };

  return {
    name: "html-utf8-charset",
    configureServer: install,
    configurePreviewServer: install,
  };
}

export default defineConfig({
  base: "/admin/", // <-- ADD THIS
  plugins: [react(), tailwindcss(), htmlUtf8Charset()],
  // shared/sanitize.ts imports dompurify; resolve it from this app's
  // node_modules (bare-specifier resolution from shared/ would miss it).
  resolve: {
    alias: {
      dompurify: fileURLToPath(new URL("./node_modules/dompurify/dist/purify.es.mjs", import.meta.url)),
    },
  },
  server: {
    // Allow the shared content module that lives next to admin/ and frontend/
    fs: { allow: [fileURLToPath(new URL("..", import.meta.url))] },
    host: "0.0.0.0",
    port: 3001,
    strictPort: true,
    hmr: {
      port: 3001,
    },
  },
});