/**
 * Lists every page in every locale with the alternates search engines use to pair translations.
 */

import { DEFAULT_LOCALE, LOCALIZED_PATHS, SUPPORTED_LOCALES } from "@/i18n/locales";
import { localizePath } from "@/i18n/navigation";

/** Describes one sitemap entry. */
export interface SitemapEntry {
  /** Absolute URL of the page. */
  readonly url: string;
  /** Absolute URL of every translation of the page, keyed by language and `x-default`. */
  readonly alternates: Readonly<Record<string, string>>;
}

const pages = ["/", ...Object.keys(LOCALIZED_PATHS)];

const escapeXml = (value: string): string =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

/**
 * Lists every page in every locale with its alternates.
 *
 * @param origin Public origin the URLs are resolved against.
 * @returns One entry per page and locale, each carrying the same alternates.
 */
export const sitemapEntries = (origin: string): SitemapEntry[] =>
  pages.flatMap((page) => {
    const urls = Object.fromEntries(
      SUPPORTED_LOCALES.map((locale) => [locale, new URL(localizePath(page, locale), origin).href]),
    );
    const alternates = { ...urls, "x-default": urls[DEFAULT_LOCALE] };

    return SUPPORTED_LOCALES.map((locale) => ({ url: urls[locale], alternates }));
  });

/**
 * Renders sitemap entries as a sitemap XML document with language alternates.
 *
 * @param entries Entries to render.
 * @returns The sitemap XML document.
 */
export const sitemapXml = (entries: readonly SitemapEntry[]): string => {
  const urls = entries.map(({ url, alternates }) => {
    const links = Object.entries(alternates).map(
      ([hreflang, href]) =>
        `<xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(href)}" />`,
    );

    return ["<url>", `<loc>${escapeXml(url)}</loc>`, ...links, "</url>"].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
};
