// Audits scripts/utility-names.json against a generated tree: every entry's new name must be a
// key of the ChatUtilitiesApi table, and its consumers are counted. Stale old keys on any binding
// of the table are already a hard error in check-tree (api-contract.mjs); this report lists the
// per-entry picture. Usage: node scripts/utility-audit.mjs [modulesDir]
import fs from "node:fs";
import path from "node:path";
import { auditContracts } from "./api-contract.mjs";

const dir = path.resolve(process.argv[2] || "source/modules");
const names = JSON.parse(fs.readFileSync(new URL("./utility-names.json", import.meta.url), "utf8"));
const files = [];
(function list(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) list(f);
    else if (f.endsWith(".jsx")) files.push(path.relative(dir, f).split(path.sep).join("/"));
  }
})(dir);
const fileSet = new Set(files);
const resolveLocal = (from, spec) => {
  const base = path.posix.normalize(path.posix.join(path.posix.dirname(from), spec));
  for (const c of [base, base + ".jsx", base + "/index.jsx"]) if (fileSet.has(c)) return c;
  return null;
};
const uses = new Map(Object.values(names).map((n) => [n, new Set()]));
const stale = new Map(Object.keys(names).map((n) => [n, new Set()]));
let keys = new Set();
const { errors } = auditContracts(dir, files, resolveLocal, (file, table, key) => {
  if (!/ChatUtilitiesApi/.test(table.name ?? "") && !/ChatUtilities\.jsx/.test(table.file ?? "")) return;
  keys = table.keys;
  if (uses.has(key)) uses.get(key).add(file);
  else if (stale.has(key)) stale.get(key).add(file);
});
// Named imports of the same function straight from the utilities module are the other consumers.
const imports = new Map(Object.values(names).map((n) => [n, new Set()]));
for (const f of files) {
  const src = fs.readFileSync(path.join(dir, f), "utf8");
  for (const m of src.matchAll(/import\s*\{([^}]*)\}\s*from\s*"([^"]+)"/g)) {
    if (!/(^|\/)ChatUtilities\.jsx$/.test(resolveLocal(f, m[2]) ?? "")) continue;
    for (const spec of m[1].split(",")) {
      const imported = spec.trim().split(/\s+as\s+/)[0];
      if (imports.has(imported)) imports.get(imported).add(f);
    }
  }
}
const rows = Object.entries(names).map(([old, now]) => ({ old, now, inTable: keys.has(now), tableConsumerFiles: uses.get(now).size, importConsumerFiles: imports.get(now).size, staleFiles: [...stale.get(old)] }));
const bad = rows.filter((r) => !r.inTable || r.staleFiles.length);
console.log(JSON.stringify({ entries: rows.length, tableKeys: keys.size, contractErrors: errors.length, bad: bad.length, rows }, null, 1));
process.exitCode = bad.length ? 1 : 0;
