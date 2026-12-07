/**
 * Replaces the target directory with a copy of the installed Grove assets.
 */

import { cpSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Describes the input of the sync grove assets params. */
interface SyncGroveAssetsParams {
  /** Directory containing the installed Grove assets. */
  sourceDirectory: string;
  /** Public directory that receives the copy. */
  targetDirectory: string;
}

/** Replaces the target directory with a copy of the installed Grove assets. */
export const syncGroveAssets = ({ sourceDirectory, targetDirectory }: SyncGroveAssetsParams) => {
  rmSync(targetDirectory, { force: true, recursive: true });
  cpSync(sourceDirectory, targetDirectory, { recursive: true });
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const groveDirectory = path.dirname(
    createRequire(import.meta.url).resolve("@newjersey/njwds/package.json"),
  );

  syncGroveAssets({
    sourceDirectory: path.join(groveDirectory, "dist", "img"),
    targetDirectory: path.resolve(import.meta.dirname, "../public/assets/grove/dist/img"),
  });
}
