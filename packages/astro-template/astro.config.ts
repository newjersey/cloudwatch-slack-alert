import { defineConfig } from "astro/config";
import { SITE_ORIGIN } from "./config/site";

export default defineConfig({
  build: {
    format: "file",
  },
  server: {
    port: 3000,
  },
  site: SITE_ORIGIN,
  trailingSlash: "never",
  vite: {
    resolve: {
      alias: {
        "@": import.meta.dirname,
      },
    },
  },
});
