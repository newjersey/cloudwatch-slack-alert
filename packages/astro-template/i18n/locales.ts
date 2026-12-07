export const SUPPORTED_LOCALES = ["en-US", "es-US"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en-US";

export const LOCALIZED_PATHS = {
  "/about": { "en-US": "/about", "es-US": "/quienes-somos" },
} as const satisfies Record<string, Record<Locale, string>>;
