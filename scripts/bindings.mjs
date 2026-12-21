import fs from "node:fs";
import { parse } from "@babel/parser";
import trav from "@babel/traverse";
for (const f of fs
  .readdirSync("source/modules")
  .filter((f) => f.endsWith(".jsx"))) {
  const s = fs.readFileSync("source/modules/" + f, "utf8");
  trav.default(parse(s, { sourceType: "module", plugins: ["jsx"] }), {
    Program(p) {
      let missing = Object.keys(p.scope.globals).filter(
        (n) => n.length < 3 || n.startsWith("_View") || n.startsWith("dep"),
      );
      if (missing.length) console.log(f, missing.slice(0, 15));
      p.stop();
    },
  });
}
