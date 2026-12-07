import { describe, expect, it } from "vitest";
import { MESSAGE_CATALOG } from "@/content/catalog";
import { SUPPORTED_LOCALES } from "@/i18n/locales";

describe("MESSAGE_CATALOG", () => {
  it("provides content for every supported locale", () => {
    for (const locale of SUPPORTED_LOCALES) {
      expect(MESSAGE_CATALOG[locale].about.heading).not.toBe("");
      expect(MESSAGE_CATALOG[locale].home.heading).not.toBe("");
      expect(MESSAGE_CATALOG[locale].notfound.heading).not.toBe("");
      expect(MESSAGE_CATALOG[locale].common.skipLink).not.toBe("");
    }
  });
});
