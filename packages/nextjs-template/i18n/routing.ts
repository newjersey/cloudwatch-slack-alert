/**
 * Defines locale routing for the application and its proxy.
 */

import { defineRouting } from "next-intl/routing";

import { DEFAULT_LOCALE, LOCALIZED_PATHS, SUPPORTED_LOCALES } from "@/i18n/locales";

/** Defines locale routing for the application and its proxy. */
export const routing = defineRouting({
  locales: SUPPORTED_LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: "as-needed",
  localeDetection: false,
  alternateLinks: false,
  pathnames: { "/": "/", ...LOCALIZED_PATHS },
});
