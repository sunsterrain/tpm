// Independent recomputation of the candidate fingerprint used by regenerate.mjs.
// Usage: node scripts/digest.mjs <path-to-source-dir>   (default: source)
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(process.argv[2] ?? "source");
const hash = createHash("sha256");
// The folders after recovery.json hold the hand-maintained structure and do not exist in the recovery baseline, whose digest is unchanged.
for (const rel of ["modules", "pages", "public", "styles", "next.config.mjs", "recovery.json", "application", "features", "services", "shared", "i18n"]) {
  const folder = path.join(root, rel);
  if (!fs.existsSync(folder)) continue;
  const names = fs.statSync(folder).isDirectory()
    ? fs.readdirSync(folder, { recursive: true }).sort()
    : [""];
  for (const name of names) {
    if (path.basename(name) === ".DS_Store") continue; // OS metadata, never part of the app
    const f = path.join(folder, name);
    if (fs.statSync(f).isFile()) hash.update(rel + "/" + name + "\0").update(fs.readFileSync(f));
  }
}
console.log(hash.digest("hex"));
