/**
 * Lists every page in every locale with the alternates search engines use to pair translations.
 */

import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from "@/i18n/locales";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/** Describes one sitemap entry. */
export interface SitemapEntry {
  /** Absolute URL of the page. */
  readonly url: string;
  /** Absolute URL of every translation of the page, keyed by language and `x-default`. */
  readonly alternates: Readonly<Record<string, string>>;
}

const pages = Object.keys(routing.pathnames) as (keyof typeof routing.pathnames)[];

/**
 * Lists every page in every locale with its alternates.
 *
 * @param origin Public origin the URLs are resolved against.
 * @returns One entry per page and locale, each carrying the same alternates.
 */
export const sitemapEntries = (origin: string): SitemapEntry[] =>
  pages.flatMap((href) => {
    const urls = Object.fromEntries(
      SUPPORTED_LOCALES.map((locale) => [
        locale,
        new URL(getPathname({ href, locale }), origin).href,
      ]),
    );
    const alternates = { ...urls, "x-default": urls[DEFAULT_LOCALE] };

    return SUPPORTED_LOCALES.map((locale) => ({ url: urls[locale], alternates }));
  });
