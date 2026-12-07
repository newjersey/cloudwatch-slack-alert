// @vitest-environment node

import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import proxy from "@/proxy";

const NEXT_INTL_LOCALE_HEADER = "x-next-intl-locale";

const requestTo = (path: string, headers: Record<string, string> = {}) =>
  new NextRequest(new URL(path, "http://localhost:3000"), { headers });

describe("proxy", () => {
  it("rewrites a translated slug to its internal route without redirecting", () => {
    const response = proxy(requestTo("/es-US/quienes-somos"));

    expect(response.headers.get("x-middleware-rewrite")).toBe("http://localhost:3000/es-US/about");
    expect(response.headers.get("location")).toBeNull();
  });

  it("redirects the internal route to the translated slug", () => {
    const response = proxy(requestTo("/es-US/about"));

    expect(response.headers.get("location")).toBe("http://localhost:3000/es-US/quienes-somos");
  });

  it.each([
    ["en-US", "/en-US/about"],
    ["es-US", "/es-US/about"],
  ])("lets the internal %s rewrite resolve instead of redirecting again", (locale, path) => {
    const response = proxy(requestTo(path, { [NEXT_INTL_LOCALE_HEADER]: locale }));

    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });
});
