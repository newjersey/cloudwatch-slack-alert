import { describe, expect, it } from "vitest";
import UnknownPage from "@/app/[locale]/[...rest]/page";

describe("unknown page route", () => {
  it("responds with not found", () => {
    expect(() => UnknownPage()).toThrow();
  });
});
