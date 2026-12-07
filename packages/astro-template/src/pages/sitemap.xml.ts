import type { APIRoute } from "astro";
import { SITE_ORIGIN } from "@/config/site";
import { sitemapEntries, sitemapXml } from "@/i18n/sitemap";

export const GET: APIRoute = () =>
  new Response(sitemapXml(sitemapEntries(SITE_ORIGIN)), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
