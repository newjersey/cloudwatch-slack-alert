/**
 * Allows crawling and points crawlers to the sitemap.
 */

import type { MetadataRoute } from "next";

import { SITE_ORIGIN } from "@/config/site";

/** Allows crawling and points crawlers to the sitemap. */
const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: "*", allow: "/" },
  sitemap: `${SITE_ORIGIN}/sitemap.xml`,
});

export default robots;
