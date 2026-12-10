import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Allow the shared content module that lives next to admin/ and frontend/
    fs: { allow: [fileURLToPath(new URL("..", import.meta.url))] },
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    proxy: {
      "/admin": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
});