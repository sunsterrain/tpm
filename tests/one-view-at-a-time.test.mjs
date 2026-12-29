// Several `{view === X && ...}` in a row are only safe when every X is a fixed value. When one X is a
// variable, two can be true together and two screens show at once: use `view === X ? ... : ...` there.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const unwrap = (node) => (ts.isParenthesizedExpression(node) ? unwrap(node.expression) : node);

function overlappingViews(text, name = "view.tsx") {
  const file = ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found = [];
  // The variable a child is shown for, or nothing when the child isn't `{variable === value && ...}`.
  const readCheck = (child) => {
    if (!ts.isJsxExpression(child) || !child.expression) return undefined;
    const shown = unwrap(child.expression);
    if (!ts.isBinaryExpression(shown) || shown.operatorToken.kind !== ts.SyntaxKind.AmpersandAmpersandToken) return undefined;
    const check = unwrap(shown.left);
    if (!ts.isBinaryExpression(check) || check.operatorToken.kind !== ts.SyntaxKind.EqualsEqualsEqualsToken) return undefined;
    return { variable: check.left.getText(file), value: check.right, line: file.getLineAndCharacterOfPosition(check.getStart(file)).line + 1 };
  };
  const visit = (node) => {
    if (ts.isJsxElement(node) || ts.isJsxFragment(node)) {
      const checks = node.children.map(readCheck).filter(Boolean);
      for (const variable of new Set(checks.map((check) => check.variable))) {
        const same = checks.filter((check) => check.variable === variable);
        const open = same.filter((check) => ts.isIdentifier(check.value));
        if (same.length > 1 && open.length) found.push(`${name}:${open[0].line} ${variable} === ${open[0].value.getText(file)}`);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  return found;
}

test("finds two screens that can show at once", () => {
  assert.equal(overlappingViews(`<div>{view === "A" && <A />}{view === kind && <B />}</div>`).length, 1);
  assert.equal(overlappingViews(`<div>{view === "A" && <A />}{view === "B" && <B />}</div>`).length, 0);
  assert.equal(overlappingViews(`<div>{view === "A" ? <A /> : view === kind ? <B /> : null}</div>`).length, 0);
});

test("no screen in the app can show together with another", () => {
  const folder = fileURLToPath(new URL("../source/", import.meta.url));
  const found = ["application", "features", "pages", "shared"].flatMap((part) =>
    readdirSync(join(folder, part), { recursive: true })
      .filter((name) => /\.(tsx|jsx)$/.test(name))
      .flatMap((name) => overlappingViews(readFileSync(join(folder, part, name), "utf8"), join(part, name))),
  );
  assert.deepEqual(found, []);
});
