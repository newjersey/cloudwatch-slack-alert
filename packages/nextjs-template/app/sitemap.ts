/**
 * Publishes the sitemap, including the translations of every page.
 */

import type { MetadataRoute } from "next";

import { SITE_ORIGIN } from "@/config/site";
import { sitemapEntries } from "@/i18n/sitemap";

/** Publishes the sitemap, including the translations of every page. */
const sitemap = (): MetadataRoute.Sitemap =>
  sitemapEntries(SITE_ORIGIN).map(({ url, alternates }) => ({
    url,
    alternates: { languages: { ...alternates } },
  }));

export default sitemap;
