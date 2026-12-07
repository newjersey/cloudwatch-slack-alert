import { DEFAULT_LOCALE, LOCALIZED_PATHS, type Locale, SUPPORTED_LOCALES } from "@/i18n/locales";

const slugFor = (path: string, locale: Locale): string =>
  path in LOCALIZED_PATHS ? LOCALIZED_PATHS[path as keyof typeof LOCALIZED_PATHS][locale] : path;

export const localizePath = (path: string, locale: Locale): string => {
  const slug = slugFor(path, locale);

  if (locale === DEFAULT_LOCALE) {
    return slug;
  }

  return `/${locale}${slug === "/" ? "" : slug}`;
};

export const otherLocale = (locale: Locale): Locale =>
  SUPPORTED_LOCALES.find((candidate) => candidate !== locale) ?? DEFAULT_LOCALE;
