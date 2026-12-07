import { describe, expect, it } from "vitest";
import { delocalizePath, localeFromPathname, localizePath, otherLocale } from "@/i18n/navigation";

describe("localizePath", () => {
  it("leaves paths unprefixed for the default locale", () => {
    expect(localizePath("/", "en-US")).toBe("/");
    expect(localizePath("/missing", "en-US")).toBe("/missing");
  });

  it("prefixes paths for other locales", () => {
    expect(localizePath("/", "es-US")).toBe("/es-US");
    expect(localizePath("/missing", "es-US")).toBe("/es-US/missing");
  });

  it("translates page slugs", () => {
    expect(localizePath("/about", "en-US")).toBe("/about");
    expect(localizePath("/about", "es-US")).toBe("/es-US/quienes-somos");
  });
});

describe("delocalizePath", () => {
  it("removes a locale prefix", () => {
    expect(delocalizePath("/es-US")).toBe("/");
    expect(delocalizePath("/es-US/missing")).toBe("/missing");
  });

  it("leaves unprefixed paths unchanged", () => {
    expect(delocalizePath("/")).toBe("/");
    expect(delocalizePath("/missing")).toBe("/missing");
  });

  it("restores the canonical page path from a translated slug", () => {
    expect(delocalizePath("/es-US/quienes-somos")).toBe("/about");
    expect(delocalizePath("/about")).toBe("/about");
  });

  it("does not treat a longer segment as a locale prefix", () => {
    expect(delocalizePath("/es-USA")).toBe("/es-USA");
  });
});

describe("otherLocale", () => {
  it("returns the alternate locale", () => {
    expect(otherLocale("en-US")).toBe("es-US");
    expect(otherLocale("es-US")).toBe("en-US");
  });
});

describe("localeFromPathname", () => {
  it("detects a locale prefix", () => {
    expect(localeFromPathname("/es-US")).toBe("es-US");
    expect(localeFromPathname("/es-US/missing")).toBe("es-US");
  });

  it("falls back to the default locale", () => {
    expect(localeFromPathname("/")).toBe("en-US");
    expect(localeFromPathname("/missing")).toBe("en-US");
    expect(localeFromPathname("/es-USA")).toBe("en-US");
  });
});
