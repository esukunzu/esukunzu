import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: "./",
  server: {
    host: "0.0.0.0",
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        about: resolve(root, "about/index.html"),
        portfolio: resolve(root, "portfolio/index.html"),
        focus: resolve(root, "focus/index.html"),
        contact: resolve(root, "contact/index.html"),
      },
    },
  },
});
