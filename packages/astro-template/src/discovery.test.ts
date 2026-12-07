// @vitest-environment node

import type { APIContext } from "astro";
import { describe, expect, it } from "vitest";
import { SITE_ORIGIN } from "@/config/site";
import { GET as robots } from "@/src/pages/robots.txt";
import { GET as sitemap } from "@/src/pages/sitemap.xml";

const context = {} as APIContext;

describe("sitemap.xml", () => {
  it("serves the sitemap as XML", async () => {
    const response = await sitemap(context);

    expect(response.headers.get("Content-Type")).toBe("application/xml; charset=utf-8");
    expect(await response.text()).toContain(`<loc>${SITE_ORIGIN}/es-US/quienes-somos</loc>`);
  });
});

describe("robots.txt", () => {
  it("allows crawling and points to the sitemap", async () => {
    const response = await robots(context);

    expect(response.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
    expect(await response.text()).toBe(
      `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`,
    );
  });
});
