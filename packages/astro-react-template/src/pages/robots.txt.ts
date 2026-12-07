/**
 * Allows crawling and points crawlers to the sitemap, at build time.
 */

import type { APIRoute } from "astro";
import { SITE_ORIGIN } from "@/config/site";

export const prerender = true;

/** Allows crawling and points crawlers to the sitemap. */
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
