import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": import.meta.dirname,
    },
  },
  test: {
    environment: "jsdom",
    exclude: ["tests/accessibility/**", "node_modules/**", ".next/**"],
    server: { deps: { inline: ["next-intl"] } },
    setupFiles: ["./tests/setup.ts"],
  },
});
