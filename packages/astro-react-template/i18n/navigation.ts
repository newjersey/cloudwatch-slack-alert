/**
 * Returns the public path of a canonical path in a locale.
 */

import { DEFAULT_LOCALE, LOCALIZED_PATHS, type Locale, SUPPORTED_LOCALES } from "@/i18n/locales";

const prefixedLocales = SUPPORTED_LOCALES.filter((locale) => locale !== DEFAULT_LOCALE);

const slugFor = (path: string, locale: Locale): string =>
  path in LOCALIZED_PATHS ? LOCALIZED_PATHS[path as keyof typeof LOCALIZED_PATHS][locale] : path;

const canonicalPathFor = (slug: string, locale: Locale): string =>
  Object.entries(LOCALIZED_PATHS).find(([, slugs]) => slugs[locale] === slug)?.[0] ?? slug;

/** Returns the public path of a canonical path in a locale. */
export const localizePath = (path: string, locale: Locale): string => {
  const slug = slugFor(path, locale);

  if (locale === DEFAULT_LOCALE) {
    return slug;
  }

  return `/${locale}${slug === "/" ? "" : slug}`;
};

/** Returns the canonical path of a public pathname. */
export const delocalizePath = (pathname: string): string => {
  for (const locale of prefixedLocales) {
    if (pathname === `/${locale}`) {
      return "/";
    }

    if (pathname.startsWith(`/${locale}/`)) {
      return canonicalPathFor(pathname.slice(locale.length + 1), locale);
    }
  }

  return canonicalPathFor(pathname, DEFAULT_LOCALE);
};

/** Returns the alternate supported locale. */
export const otherLocale = (locale: Locale): Locale =>
  SUPPORTED_LOCALES.find((candidate) => candidate !== locale) ?? DEFAULT_LOCALE;

/** Returns the locale a public pathname belongs to. */
export const localeFromPathname = (pathname: string): Locale =>
  prefixedLocales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  ) ?? DEFAULT_LOCALE;
