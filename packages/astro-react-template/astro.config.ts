import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import awsAmplify from "astro-aws-amplify";
import { SITE_ORIGIN } from "./config/site";

export default defineConfig({
  adapter: awsAmplify({
    runtime: "nodejs22.x",
  }),
  integrations: [react()],
  output: "server",
  server: {
    port: 3000,
  },
  site: SITE_ORIGIN,
  trailingSlash: "never",
  vite: {
    plugins: [
      {
        apply: "build",
        config: () => ({
          ssr: {
            noExternal: true,
          },
        }),
        name: "bundle-server-dependencies",
      },
    ],
    resolve: {
      alias: {
        "@": import.meta.dirname,
      },
    },
  },
});
