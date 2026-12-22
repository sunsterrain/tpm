const fs = require("fs"), postcss = require("postcss"), tailwind = require("tailwindcss");
const OUT = process.env.OUT || require("path").join(__dirname, "report"); require("fs").mkdirSync(OUT, { recursive: true });
const lc = require("lightningcss");
const mini = (css) => lc.transform({ filename: "x.css", code: Buffer.from(css), minify: true, targets: TARGETS }).code.toString();
const TARGETS = { chrome: 95 << 16, firefox: 90 << 16, safari: 14 << 16 };
const origCss = mini(fs.readFileSync(process.env.CSS || require("path").join(__dirname, "../source/styles/site.css"), "utf8"));
const orig = postcss.parse(origCss);
// Class candidates from every selector.
const cands = new Set();
const unesc = (s) => s.replace(/\\([0-9a-fA-F]{1,6}\s?|.)/g, (m, c) => (/^[0-9a-fA-F]/.test(c) && c.length > 1 ? String.fromCodePoint(parseInt(c, 16)) : c));
orig.walkRules((r) => { for (const m of r.selector.matchAll(/\.((?:\\.|[\w-])+)/g)) cands.add(unesc(m[1])); });
fs.writeFileSync(require("path").join(OUT, "cands.txt"), [...cands].join("\n"));
const configFile = require("path").resolve(process.argv[2] || require("path").join(__dirname, "tailwind.config.cjs"));
const config = require(configFile);
config.content = [{ raw: [...cands].join(" "), extension: "html" }];
const key = (r) => { const ctx = []; let p = r.parent; while (p && p.type === "atrule") { ctx.unshift("@" + p.name + " " + p.params); p = p.parent; } return ctx.join(" | ") + " || " + r.selector.replace(/\s+/g, " "); };
const decls = (r) => r.nodes.filter((n) => n.type === "decl").map((d) => d.prop + ":" + d.value.replace(/\s+/g, " ") + (d.important ? "!" : "")).join(";");
const index = (root) => { const m = new Map(); root.walkRules((r) => { const k = key(r); m.set(k, (m.has(k) ? m.get(k) + ";" : "") + decls(r)); }); return m; };
postcss([tailwind(config), require("autoprefixer")({ overrideBrowserslist: (process.env.BL || "defaults").split(",") })]).process("@tailwind base;@tailwind components;@tailwind utilities;", { from: undefined }).then((res) => {
  fs.writeFileSync(require("path").join(OUT, "rebuilt.css"), res.css);
  const A = index(orig), B = index(postcss.parse(mini(res.css)));
  let same = 0; const diff = [], missing = [], extra = [];
  for (const [k, v] of A) { if (!B.has(k)) missing.push(k + " {" + v + "}"); else if (B.get(k) === v) same++; else diff.push(k + "\n  orig: " + v + "\n  new:  " + B.get(k)); }
  for (const [k, v] of B) if (!A.has(k)) extra.push(k + " {" + v + "}");
  fs.writeFileSync(require("path").join(OUT, "report-diff.txt"), diff.join("\n")); fs.writeFileSync(require("path").join(OUT, "report-missing.txt"), missing.join("\n")); fs.writeFileSync(require("path").join(OUT, "report-extra.txt"), extra.join("\n"));
  console.log({ cands: cands.size, orig: A.size, rebuilt: B.size, same, diff: diff.length, missing: missing.length, extra: extra.length });
});
