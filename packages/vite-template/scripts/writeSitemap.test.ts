import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { robotsTxt, writeSitemap } from "./writeSitemap";

const ORIGIN = "https://innovation.nj.gov";

describe("robotsTxt", () => {
  it("allows crawling and points to the sitemap", () => {
    expect(robotsTxt(ORIGIN)).toBe(`User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
  });
});

describe("writeSitemap", () => {
  let directory: string;

  beforeEach(() => {
    directory = path.join(mkdtempSync(path.join(tmpdir(), "sitemap-")), "dist");
  });

  afterEach(() => {
    rmSync(path.dirname(directory), { force: true, recursive: true });
  });

  it("writes the sitemap and robots.txt, creating the directory when needed", () => {
    writeSitemap({ origin: ORIGIN, directory });

    expect(readFileSync(path.join(directory, "sitemap.xml"), "utf8")).toContain(
      `<loc>${ORIGIN}/es-US/quienes-somos</loc>`,
    );
    expect(readFileSync(path.join(directory, "robots.txt"), "utf8")).toBe(robotsTxt(ORIGIN));
  });
});
