/**
 * Writes the sitemap and robots.txt of the production build.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { SITE_ORIGIN } from "@/config/site";
import { sitemapEntries, sitemapXml } from "@/i18n/sitemap";

/** Describes the input of the write sitemap params. */
interface WriteSitemapParams {
  /** Public origin the URLs are resolved against. */
  origin: string;
  /** Build output directory that receives the files. */
  directory: string;
}

/**
 * Renders robots.txt, which allows crawling and points crawlers to the sitemap.
 *
 * @param origin Public origin the sitemap URL is resolved against.
 * @returns The robots.txt document.
 */
export const robotsTxt = (origin: string): string =>
  `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;

/** Writes the sitemap and robots.txt into the build output directory. */
export const writeSitemap = ({ origin, directory }: WriteSitemapParams) => {
  mkdirSync(directory, { recursive: true });
  writeFileSync(path.join(directory, "sitemap.xml"), sitemapXml(sitemapEntries(origin)));
  writeFileSync(path.join(directory, "robots.txt"), robotsTxt(origin));
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeSitemap({ origin: SITE_ORIGIN, directory: path.resolve(import.meta.dirname, "../dist") });
}
