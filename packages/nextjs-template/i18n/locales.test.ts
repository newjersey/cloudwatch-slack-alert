import { describe, expect, it } from "vitest";
import { otherLocale } from "@/i18n/locales";

describe("otherLocale", () => {
  it("returns the alternate locale", () => {
    expect(otherLocale("en-US")).toBe("es-US");
    expect(otherLocale("es-US")).toBe("en-US");
  });
});
