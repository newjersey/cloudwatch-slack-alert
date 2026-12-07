/**
 * Locales the application supports.
 */

/** Locales the application supports. */
export const SUPPORTED_LOCALES = ["en-US", "es-US"] as const;

/** A supported locale. */
export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** Locale served without a route prefix. */
export const DEFAULT_LOCALE: Locale = "en-US";

/** Public slug of each translated page in every locale. */
export const LOCALIZED_PATHS = {
  "/about": { "en-US": "/about", "es-US": "/quienes-somos" },
} as const satisfies Record<string, Record<Locale, string>>;

/** Returns the alternate supported locale. */
export const otherLocale = (locale: Locale): Locale =>
  SUPPORTED_LOCALES.find((candidate) => candidate !== locale) ?? DEFAULT_LOCALE;
