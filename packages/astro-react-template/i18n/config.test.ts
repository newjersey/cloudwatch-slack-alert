import { describe, expect, it } from "vitest";
import i18n from "@/i18n/config";

describe("i18next configuration", () => {
  it("preserves empty messages used to omit optional content", () => {
    const instance = i18n.cloneInstance({ forkResourceStore: true });
    instance.addResourceBundle("en-US", "empty-test", { optional: "" });

    expect(instance.getFixedT("en-US", "empty-test")("optional")).toBe("");
  });
});
