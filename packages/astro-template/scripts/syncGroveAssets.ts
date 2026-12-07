import { cpSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

interface SyncGroveAssetsParams {
  sourceDirectory: string;
  targetDirectory: string;
}

export const syncGroveAssets = ({ sourceDirectory, targetDirectory }: SyncGroveAssetsParams) => {
  rmSync(targetDirectory, { force: true, recursive: true });
  cpSync(sourceDirectory, targetDirectory, { recursive: true });
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const groveDirectory = path.dirname(
    createRequire(import.meta.url).resolve("@newjersey/njwds/package.json"),
  );

  syncGroveAssets({
    sourceDirectory: path.join(groveDirectory, "dist"),
    targetDirectory: path.resolve(import.meta.dirname, "../public/assets/grove/dist"),
  });
}
