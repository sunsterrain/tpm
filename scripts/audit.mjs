import { vendor } from "./vendors.mjs";
import fs from "node:fs";
import trav from "@babel/traverse";
import { parse } from "@babel/parser";
const missing = new Set();
for (const f of fs
  .readdirSync("source/modules")
  .filter((f) => f.endsWith(".jsx"))) {
  const s = fs.readFileSync("source/modules/" + f, "utf8");
  if (!s.includes("import * as pkg")) continue;
  trav.default(parse(s, { sourceType: "module", plugins: ["jsx"] }), {
    VariableDeclarator(p) {
      const id = p.node.init?.name?.match(/^dep(\d+)$/)?.[1],
        v = vendor[id];
      if (!v?.includes(" ") || !p.node.id.name) return;
      for (let r of p.scope.getBinding(p.node.id.name)?.referencePaths || []) {
        const prop = r.parent.property?.name;
        if (prop && !v.includes(" " + prop + ":"))
          missing.add(id + " " + prop + " " + v.split(" ")[0] + " " + f);
      }
    },
  });
}
console.log([...missing].slice(0, 50));
