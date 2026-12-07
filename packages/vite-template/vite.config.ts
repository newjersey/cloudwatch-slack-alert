import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@/content": `${import.meta.dirname}/content`,
      "@": `${import.meta.dirname}/src`,
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "react", test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: "router", test: /node_modules[\\/](react-router|react-router-dom)[\\/]/ },
            {
              name: "design-system",
              test: /node_modules[\\/](@trussworks[\\/]react-uswds|focus-trap|focus-trap-react|tabbable)[\\/]/,
            },
          ],
        },
      },
    },
  },
  server: {
    port: 3000,
  },
  preview: {
    port: 3000,
  },
});
