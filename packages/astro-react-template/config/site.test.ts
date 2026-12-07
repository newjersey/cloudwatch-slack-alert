import { describe, expect, it } from "vitest";
import { DEFAULT_SITE_ORIGIN, resolveSiteOrigin } from "@/config/site";

describe("resolveSiteOrigin", () => {
  it("falls back to the local development origin when SITE_URL is unset or empty", () => {
    expect(resolveSiteOrigin(undefined)).toBe(DEFAULT_SITE_ORIGIN);
    expect(resolveSiteOrigin("")).toBe(DEFAULT_SITE_ORIGIN);
  });

  it("uses the origin of the configured URL", () => {
    expect(resolveSiteOrigin("https://innovation.nj.gov")).toBe("https://innovation.nj.gov");
    expect(resolveSiteOrigin("https://innovation.nj.gov/")).toBe("https://innovation.nj.gov");
    expect(resolveSiteOrigin("https://innovation.nj.gov/path?query")).toBe(
      "https://innovation.nj.gov",
    );
  });

  it("rejects a value that is not an absolute http or https URL", () => {
    expect(() => resolveSiteOrigin("innovation.nj.gov")).toThrow(/SITE_URL/);
    expect(() => resolveSiteOrigin("ftp://innovation.nj.gov")).toThrow(/SITE_URL/);
  });
});
