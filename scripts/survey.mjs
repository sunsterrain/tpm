#!/usr/bin/env node
// Counts how the JSX in a modules tree is built, so the component survey can be repeated on any regeneration.
//   node scripts/survey.mjs <modules dir>          prints JSON
import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const files = (dir, rel = "") => fs.readdirSync(path.join(dir, rel), { withFileTypes: true }).flatMap((e) => {
  const r = rel ? `${rel}/${e.name}` : e.name;
  return e.isDirectory() ? files(dir, r) : e.name.endsWith(".jsx") ? [r] : [];
});
const bump = (m, k, n = 1) => (m[k] = (m[k] || 0) + n);
const sorted = (m, n = 40) => Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n));

export function survey(dir) {
  const out = { files: 0, intrinsic: 0, withClassName: { static: 0, dynamic: 0, spread: 0 }, byTag: {}, dynamicByTag: {}, ui: {}, shared: {}, svg: { SvgIcon: 0, plainSvg: 0, StrokePath: 0, plainPath: 0 }, topStatic: {}, topDynamic: {} };
  for (const rel of files(dir)) {
    if (rel.startsWith("components/ui/")) continue;
    out.files++;
    const ast = parse(fs.readFileSync(path.join(dir, rel), "utf8"), { sourceType: "module", plugins: ["jsx"] });
    const imported = new Map();
    traverse(ast, {
      ImportDeclaration(p) {
        const from = p.node.source.value;
        const kind = from.includes("components/ui/") ? "ui" : from.includes("/components/") ? "shared" : null;
        if (kind) for (const s of p.node.specifiers) imported.set(s.local.name, kind);
      },
      JSXOpeningElement(p) {
        const n = p.node.name;
        if (!t.isJSXIdentifier(n)) return;
        const name = n.name;
        if (/^[A-Z]/.test(name)) {
          const kind = imported.get(name);
          if (kind === "ui") bump(out.ui, name);
          else if (kind === "shared") bump(out.shared, name);
          if (name === "SvgIcon") out.svg.SvgIcon++;
          if (name === "StrokePath") out.svg.StrokePath++;
          return;
        }
        out.intrinsic++;
        if (name === "svg") out.svg.plainSvg++;
        if (name === "path") out.svg.plainPath++;
        const cls = p.node.attributes.find((a) => t.isJSXAttribute(a) && a.name.name === "className");
        if (!cls) return;
        const spread = p.node.attributes.some((a) => t.isJSXSpreadAttribute(a));
        const isStatic = t.isStringLiteral(cls.value) || (t.isJSXExpressionContainer(cls.value) && t.isStringLiteral(cls.value.expression));
        if (isStatic) {
          const v = t.isStringLiteral(cls.value) ? cls.value.value : cls.value.expression.value;
          if (spread) out.withClassName.spread++;
          else { out.withClassName.static++; bump(out.byTag, name); bump(out.topStatic, `${name} ${v}`); }
        } else { out.withClassName.dynamic++; bump(out.dynamicByTag, name); }
      },
    });
  }
  out.byTag = sorted(out.byTag, 15);
  out.dynamicByTag = sorted(out.dynamicByTag, 15);
  out.topStatic = sorted(out.topStatic, 15);
  out.ui = sorted(out.ui);
  out.shared = sorted(out.shared, 10);
  delete out.topDynamic;
  return out;
}
if (process.argv[2]) console.log(JSON.stringify(survey(process.argv[2]), null, 2));
