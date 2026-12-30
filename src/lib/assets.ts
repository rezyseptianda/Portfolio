import fs from "node:fs";
import path from "node:path";

/**
 * Checks on the server whether a local file exists inside `/public`
 * so optional user-supplied assets (such as `public/images/profile.jpg`)
 * never trigger 404 console errors when absent.
 */
export function publicAssetExists(publicUrlPath: string): boolean {
  const normalized = publicUrlPath.replace(/^\/+/, "");
  if (!normalized || normalized.includes("..")) {
    return false;
  }
  const fullPath = path.join(process.cwd(), "public", normalized);
  return fs.existsSync(fullPath);
}
