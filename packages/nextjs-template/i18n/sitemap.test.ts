import { describe, expect, it } from "vitest";
import { sitemapEntries } from "@/i18n/sitemap";

const ORIGIN = "https://innovation.nj.gov";

describe("sitemapEntries", () => {
  it("lists every page in every locale with its translated slug", () => {
    expect(sitemapEntries(ORIGIN).map(({ url }) => url)).toEqual([
      `${ORIGIN}/`,
      `${ORIGIN}/es-US`,
      `${ORIGIN}/about`,
      `${ORIGIN}/es-US/quienes-somos`,
    ]);
  });

  it("lists each page itself among its alternates", () => {
    for (const { url, alternates } of sitemapEntries(ORIGIN)) {
      expect(Object.values(alternates)).toContain(url);
    }
  });

  it("links every alternate back to the page that lists it", () => {
    const entries = sitemapEntries(ORIGIN);

    for (const { alternates } of entries) {
      for (const href of Object.values(alternates)) {
        expect(entries.find(({ url }) => url === href)?.alternates).toEqual(alternates);
      }
    }
  });

  it("names the language of each alternate and falls back to English", () => {
    const about = sitemapEntries(ORIGIN).find(({ url }) => url === `${ORIGIN}/about`);

    expect(about?.alternates).toEqual({
      "en-US": `${ORIGIN}/about`,
      "es-US": `${ORIGIN}/es-US/quienes-somos`,
      "x-default": `${ORIGIN}/about`,
    });
  });
});
