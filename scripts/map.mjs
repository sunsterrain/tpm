import fs from "node:fs";
import { parse } from "acorn";
const dir = "../src/_next/static/chunks/";
export const groups = [],
  byId = new Map();
for (const file of fs
  .readdirSync(dir)
  .filter((x) => x.endsWith(".js") && !x.startsWith("turbopack"))) {
  const code = fs.readFileSync(dir + file, "utf8");
  if (!code.slice(0, 120).includes("TURBOPACK")) continue;
  for (const stmt of parse(code, { ecmaVersion: "latest" }).body) {
    let ids = [];
    for (const n of stmt.expression?.arguments?.[0]?.elements ?? []) {
      if (n.type === "Literal" && typeof n.value === "number")
        ids.push(n.value);
      if (!n.params) continue;
      const src = code.slice(n.start, n.end),
        p = n.params[0]?.name;
      const calls = [
        ...src.matchAll(new RegExp("\\b" + p + "\\.(\\w+)\\((\\d*)", "g")),
      ];
      const deps = [
        ...new Set(
          calls
            .filter((m) => ["i", "r", "A"].includes(m[1]) && m[2])
            .map((m) => +m[2]),
        ),
      ];
      const g = { ids, file, src, deps, id: ids[0] };
      groups.push(g);
      for (const id of ids) byId.set(id, g);
      ids = [];
    }
  }
}
const seen = new Set();
function visit(id) {
  const g = byId.get(id);
  if (!g || seen.has(g)) return;
  seen.add(g);
  g.deps.forEach(visit);
}
visit(110477);
visit(262727);
export const graph = [...seen];
if (process.argv[1]?.endsWith("map.mjs")) {
  console.log(groups.length, graph.length);
  for (const g of graph)
    if (g.src.length > 9000 || g.ids.includes(262727))
      console.log(
        g.id,
        g.ids.length,
        g.src.length,
        g.file.slice(0, 5),
        g.src.slice(0, 65),
        g.src.slice(-60),
      );
}
