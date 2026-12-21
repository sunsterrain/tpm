import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { transformSource } from "../scripts/native-imports.mjs";
import { unbagDir } from "../scripts/unbag.mjs";

test("a package shim becomes a named import and call sites lose the (0, x) wrapper", () => {
  const { code, stats } = transformSource(`import * as P from "react-dom";
const SI = { createPortal: P["createPortal"] };
var S = SI;
export function A() { return (0, S.createPortal)(1, 2); }
`);
  assert.equal(stats.shims, 1);
  assert.match(code, /import \{ createPortal \} from "react-dom"/);
  assert.match(code, /createPortal\(1, 2\)/);
  assert.doesNotMatch(code, /SI|\(0,/);
});

test("code without shims is left untouched", () => {
  const src = 'import x from "./x.jsx";\nexport const y = x + 1;\n';
  assert.equal(transformSource(src), null);
});

test("unbag moves a shared import out of a view's props and into the view", () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "unbag-"));
  fs.writeFileSync(path.join(d, "Util.jsx"), "export function fmt(x) { return String(x); }\n");
  fs.writeFileSync(
    path.join(d, "View.jsx"),
    'export function renderRow({ fmt, row }) { return <b>{fmt(row)}</b>; }\n',
  );
  fs.writeFileSync(
    path.join(d, "Page.jsx"),
    'import { fmt } from "./Util.jsx";\nimport { renderRow } from "./View.jsx";\nexport function Page({ row }) { return renderRow({ fmt, row }); }\n',
  );
  const r = unbagDir(d);
  assert.ok(r.names >= 1);
  const view = fs.readFileSync(path.join(d, "View.jsx"), "utf8");
  const page = fs.readFileSync(path.join(d, "Page.jsx"), "utf8");
  assert.match(view, /import \{ fmt \} from "\.\/Util\.jsx"/);
  assert.doesNotMatch(view, /\{ fmt, row \}|\{\s*fmt,/);
  assert.doesNotMatch(page, /renderRow\(\{\s*fmt/);
});
