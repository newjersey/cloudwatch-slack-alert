import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { SITE_ORIGIN } from "@/config/site";

describe("sitemap", () => {
  it("publishes each page with its language alternates", () => {
    const about = sitemap().find(({ url }) => url === `${SITE_ORIGIN}/es-US/quienes-somos`);

    expect(about?.alternates?.languages).toEqual({
      "en-US": `${SITE_ORIGIN}/about`,
      "es-US": `${SITE_ORIGIN}/es-US/quienes-somos`,
      "x-default": `${SITE_ORIGIN}/about`,
    });
  });
});

describe("robots", () => {
  it("allows crawling and points to the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    });
  });
});
