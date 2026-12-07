import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { syncGroveAssets } from "./syncGroveAssets";

describe("syncGroveAssets", () => {
  let workspace: string;
  let sourceDirectory: string;
  let targetDirectory: string;

  beforeEach(() => {
    workspace = mkdtempSync(path.join(tmpdir(), "grove-assets-"));
    sourceDirectory = path.join(workspace, "source");
    targetDirectory = path.join(workspace, "public", "assets", "grove", "dist", "img");
    mkdirSync(sourceDirectory);
    writeFileSync(path.join(sourceDirectory, "sprite.svg"), "current");
  });

  afterEach(() => {
    rmSync(workspace, { force: true, recursive: true });
  });

  it("copies the Grove images into the public directory", () => {
    syncGroveAssets({ sourceDirectory, targetDirectory });

    expect(readFileSync(path.join(targetDirectory, "sprite.svg"), "utf8")).toBe("current");
  });

  it("removes assets that Grove no longer provides", () => {
    mkdirSync(targetDirectory, { recursive: true });
    writeFileSync(path.join(targetDirectory, "removed.svg"), "stale");

    syncGroveAssets({ sourceDirectory, targetDirectory });

    expect(existsSync(path.join(targetDirectory, "removed.svg"))).toBe(false);
  });

  it("fails when the Grove images are missing", () => {
    expect(() =>
      syncGroveAssets({ sourceDirectory: path.join(workspace, "missing"), targetDirectory }),
    ).toThrow();
  });
});
