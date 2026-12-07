import { describe, expect, it } from "vitest";
import { routing } from "@/i18n/routing";

describe("routing", () => {
  it("serves translated page slugs", () => {
    expect(routing.pathnames["/about"]).toEqual({ "en-US": "/about", "es-US": "/quienes-somos" });
  });

  it("leaves language alternates to the sitemap", () => {
    expect(routing.alternateLinks).toBe(false);
  });
});
