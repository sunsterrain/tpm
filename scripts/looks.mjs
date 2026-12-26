// Gives the remaining long class lists a name. Menu buttons, menu panels, suggestion lists, transitions, fields and
// plain elements become components whose props say what the classes were for:
//   <MenuButton className={joinClassNames(open ? "bg-…" : "hover:bg-…", "p-2 rounded-lg …")}>
//   <MenuTrigger variant={open ? "highlighted" : "toolbar"} padding="iconMd" rounded="lg" …>
// The names are in looks-table.mjs. An element keeps its set of classes, its props and its place in the React tree;
// classes without a name stay in `className`.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";
import { alternatives, jsxFiles } from "./presets.mjs";
import { ELEMENTS, EXISTING, TABLES, TRANSITIONS } from "./looks-table.mjs";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const UI = "components/ui";
const JOIN_FILE = "ui/joinClassNames.jsx";
const HEADLESS = "@headlessui/react";
const LOOKS_FILE = { Button: "buttonLooks", Field: "fieldLooks", MenuPanel: "panelLooks", Text: "textLooks" };
const LOOKS_NAME = { Button: "BUTTON_LOOKS", Field: "FIELD_LOOKS", MenuPanel: "PANEL_LOOKS", Text: "TEXT_LOOKS" };
const tokens = (s) => s.split(/\s+/).filter(Boolean);
const keyOf = (s) => tokens(s).sort().join(" ");
const print = (ast, code) => gen(ast, { jsescOption: { minimal: true } }, code).code + "\n";

// The tables a component already has, read from its source.
export function readTables(dir, component) {
  const file = path.join(dir, UI, `${component}.jsx`);
  if (!fs.existsSync(file)) return {};
  let body = "";
  for (const line of [file]) {
    const code = fs.readFileSync(line, "utf8");
    for (const m of code.matchAll(/^import \{[^}]*\} from "\.\/([\w.]+)";/gm)) {
      if (!/^ordered\.[jt]s$/.test(m[1])) body += fs.readFileSync(path.join(dir, UI, m[1]), "utf8").replace(/^export /gm, "");
    }
    body += code.slice(0, code.indexOf("export function")).replace(/^import [^;]*;/gm, "");
  }
  return new Function(`${body}; return AXES;`)();
}

// Existing options first, then the additions that say something new.
export function mergeTables(existing, added) {
  const all = {};
  for (const [axis, v] of Object.entries(existing)) all[axis] = typeof v === "string" ? v : { ...v };
  const fresh = [];
  for (const [axis, v] of Object.entries(added)) {
    if (typeof v === "string") {
      if (all[axis] === undefined) (all[axis] = v), fresh.push([axis, null]);
      else if (all[axis] !== v) throw new Error(`looks: ${axis} already means "${all[axis]}"`);
      continue;
    }
    if (typeof all[axis] === "string") throw new Error(`looks: ${axis} is a flag`);
    all[axis] ??= {};
    const seen = new Set(Object.values(all[axis]).map(keyOf));
    for (const [name, classes] of Object.entries(v)) {
      if (seen.has(keyOf(classes))) continue;
      if (Object.hasOwn(all[axis], name)) throw new Error(`looks: ${axis}.${name} already means "${all[axis][name]}"`);
      all[axis][name] = classes;
      fresh.push([axis, name]);
    }
  }
  return { all, fresh: new Set(fresh.map((x) => x.join("."))) };
}

// Largest named group first; a prop is used once. Returns the props and what has no name.
export function matchLooks(list, options, taken) {
  const left = new Set(list);
  const props = new Map();
  for (const { axis, name, set } of options) {
    if (props.has(axis) || taken.has(axis) || !set.every((x) => left.has(x))) continue;
    set.forEach((x) => left.delete(x));
    props.set(axis, name);
  }
  return { props, left: [...left] };
}

export function optionsOf(table) {
  const out = [];
  for (const [axis, v] of Object.entries(table)) {
    if (typeof v === "string") out.push({ axis, name: true, set: tokens(v) });
    else for (const [name, classes] of Object.entries(v)) if (classes) out.push({ axis, name, set: tokens(classes) });
  }
  return out.map((o, i) => ({ ...o, i })).sort((a, b) => b.set.length - a.set.length || a.i - b.i);
}

const simple = (n) =>
  t.isIdentifier(n) || t.isLiteral(n) ||
  (t.isMemberExpression(n) && !n.computed && simple(n.object)) ||
  (t.isOptionalMemberExpression(n) && !n.computed && simple(n.object)) ||
  (t.isUnaryExpression(n) && simple(n.argument)) ||
  ((t.isBinaryExpression(n) || t.isLogicalExpression(n)) && simple(n.left) && simple(n.right));

export function looksFile(code, rel, tables, record) {
  const stats = {};
  const used = new Set(); // "Table.axis.name"
  const made = new Set(); // components used
  const leftovers = [];
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const dir = path.posix.dirname(rel);
  const plan = new Map(); // element -> { to, attributes, uses }
  const nameOf = new Map();
  const groups = [];
  let program;
  const importOf = (scope, name) => {
    const b = scope.getBinding(name);
    return b && (t.isImportSpecifier(b.path.node) || t.isImportDefaultSpecifier(b.path.node)) ? { source: b.path.parent.source.value, isDefault: t.isImportDefaultSpecifier(b.path.node), name: b.path.node.imported?.name } : null;
  };
  const local = (imp) => (imp && imp.source.startsWith(".") ? path.posix.join(dir, imp.source) : null);
  // className -> { list, conds, others } or null when it isn't a plain list
  const read = (scope, value) => {
    const r = { list: [], conds: [], others: [] };
    const text = (n) => (t.isStringLiteral(n) ? n.value : t.isTemplateLiteral(n) && !n.expressions.length ? n.quasis[0].value.cooked : t.isNullLiteral(n) || (t.isIdentifier(n) && n.name === "undefined") ? "" : null);
    const one = (n) => {
      const s = text(n);
      if (s !== null) return void r.list.push(...tokens(s));
      if (t.isConditionalExpression(n) && text(n.consequent) !== null && text(n.alternate) !== null) {
        const [a, b] = [tokens(text(n.consequent)), tokens(text(n.alternate))];
        const both = a.filter((x) => b.includes(x));
        r.list.push(...both);
        return void r.conds.push({ node: n, test: n.test, yes: a.filter((x) => !both.includes(x)), no: b.filter((x) => !both.includes(x)), both });
      }
      if (t.isLogicalExpression(n, { operator: "&&" }) && text(n.right) !== null) return void r.conds.push({ node: n, test: n.left, yes: tokens(text(n.right)), no: [], both: [] });
      r.others.push(n);
    };
    if (t.isStringLiteral(value)) one(value);
    else {
      const v = value.expression;
      if (t.isFunction(v)) return null;
      if (t.isCallExpression(v) && t.isIdentifier(v.callee, { name: "joinClassNames" })) {
        if (local(importOf(scope, "joinClassNames")) !== JOIN_FILE || v.arguments.some((a) => t.isSpreadElement(a))) return null;
        r.join = true;
        v.arguments.forEach(one);
      } else one(v);
    }
    // A lone dynamic value may be a function; joinClassNames only ever takes strings.
    return r.others.length && !r.join ? null : r;
  };
  const attr = (name, value) => t.jsxAttribute(t.jsxIdentifier(name), value === true ? null : t.isNode(value) ? t.jsxExpressionContainer(value) : t.stringLiteral(value));

  const elements = (p) => {
    const o = p.node.openingElement;
    if (!t.isJSXIdentifier(o.name)) return;
    const name = o.name.name;
    nameOf.set(p.node, name);
    if (o.attributes.some((a) => !t.isJSXAttribute(a) || !t.isJSXIdentifier(a.name))) return;
    const imp = /^[a-z]/.test(name) ? null : importOf(p.scope, name);
    if (name === "Transition" || name === "TransitionChild") {
      if (imp?.source !== HEADLESS) return;
      const has = new Map(o.attributes.map((a) => [a.name.name, a.value]));
      const hit = TRANSITIONS.find(
        (x) => x.of === name && t.isJSXExpressionContainer(has.get("as")) && t.isIdentifier(has.get("as").expression, { name: "Fragment" }) && Object.entries(x.sets).every(([k, v]) => t.isStringLiteral(has.get(k), { value: v })) &&
          ["enter", "enterFrom", "enterTo", "leave", "leaveFrom", "leaveTo", "entered"].every((k) => !has.has(k) || k in x.sets),
      );
      if (hit) plan.set(p.node, { to: hit.name, attributes: o.attributes.filter((a) => a.name.name !== "as" && !(a.name.name in hit.sets)), uses: [] });
      return;
    }
    const known = Object.hasOwn(EXISTING, name) && local(imp) === (EXISTING[name].file || `${UI}/${name}.jsx`) ? EXISTING[name] : null;
    const kind = Object.hasOwn(ELEMENTS, name) ? ELEMENTS[name] : null;
    if (!known && !kind) return;
    if (!known && kind.from && imp?.source !== kind.from) return;
    if (!known && kind.from && !!kind.default !== imp.isDefault) return;
    const table = (known || kind).table;
    const { all, options } = tables[table];
    const names = o.attributes.map((a) => a.name.name);
    // A prop that meant something else to the element below must keep that meaning.
    if (known) for (const n of names) if (tables[table].newAxes.has(n)) throw new Error(`looks: ${rel} already passes ${n} to ${name}`);
    if (!known && names.some((n) => n !== "as" && Object.hasOwn(all, n))) return;
    let rest = o.attributes;
    if (!known && kind.fixed) {
      for (const [k, v] of Object.entries(kind.fixed)) {
        const a = rest.find((x) => x.name.name === k);
        if (!t.isStringLiteral(a?.value, { value: v })) return;
        rest = rest.filter((x) => x !== a);
      }
    } else if (kind && !known && !kind.from && names.includes("as")) return;
    const cls = rest.filter((a) => a.name.name === "className");
    if (cls.length !== 1 || !cls[0].value) return;
    const r = read(p.scope, cls[0].value);
    if (!r) return;
    const taken = new Set([...names, ...(known?.sets || [])]);
    const m = matchLooks(r.list, options, taken);
    const uses = [...m.props].map(([axis, n]) => `${table}.${axis}${n === true ? "" : "." + n}`);
    const made1 = [...m.props].map(([axis, n]) => attr(axis, n));
    let count = r.list.length - m.left.length;
    let leftCount = m.left.length;
    const keep = [];
    const busy = new Set([...taken, ...m.props.keys()]);
    for (const c of r.conds) {
      const a = matchLooks(c.yes, options, busy);
      const b = matchLooks(c.no, options, busy);
      const axes = new Set([...a.props.keys(), ...b.props.keys()]);
      const total = c.yes.length + c.no.length;
      if (a.left.length || b.left.length || !axes.size || axes.size > 3 || (axes.size > 1 && !simple(c.test))) {
        leftCount += total;
        keep.push(c);
        continue;
      }
      count += total;
      const lit = (v) => (v === undefined ? t.identifier("undefined") : t.stringLiteral(v));
      for (const axis of axes) {
        busy.add(axis);
        const [y, n] = [a.props.get(axis), b.props.get(axis)];
        for (const v of [y, n]) if (v !== undefined) uses.push(`${table}.${axis}${v === true ? "" : "." + v}`);
        const test = t.cloneNode(c.test);
        made1.push(attr(axis, y === true && n === true ? true : y === true ? test : n === true ? t.unaryExpression("!", test) : t.conditionalExpression(test, lit(y), lit(n))));
      }
    }
    leftovers.push({ rel, name, left: m.left, keep: keep.map((c) => [c.yes, c.no]), min: !known && kind.min && (count < kind.min || leftCount > count * 1.5) });
    if (!count) return;
    if (!known && kind.min && (count < kind.min || leftCount > count * 1.5)) return;
    // What is left, in the order it was written.
    const parts = [];
    if (m.left.length) parts.push(t.stringLiteral(m.left.join(" ")));
    for (const c of keep) {
      const s = (x) => t.stringLiteral(x.join(" "));
      parts.push(c.both.length ? t.conditionalExpression(c.test, s(c.yes), s(c.no)) : c.node);
    }
    parts.push(...r.others);
    if (parts.length === 1 && !(r.join && t.isLogicalExpression(parts[0])) && !r.others.length) made1.push(attr("className", t.isStringLiteral(parts[0]) ? parts[0].value : parts[0]));
    else if (parts.length) made1.push(attr("className", t.callExpression(t.identifier("joinClassNames"), parts)));
    if (parts.length && !r.join && t.isLogicalExpression(parts[0])) made1[made1.length - 1] = attr("className", parts.length === 1 ? parts[0] : t.callExpression(t.identifier("joinClassNames"), parts));
    let to = known ? name : kind.component;
    if (to === "Stack" && !known && !m.props.has("layout")) to = "Box";
    plan.set(p.node, { to, attributes: rest.flatMap((a) => (a === cls[0] ? made1 : [a])), uses, join: parts.length > 1 && !r.join });
  };

  traverse(ast, {
    Program: (p) => void (program = p),
    JSXElement: elements,
    ConditionalExpression: (p) => void groups.push(alternatives(p.node)),
    Function(p) {
      if (!t.isBlockStatement(p.node.body)) return;
      const all = [];
      p.traverse({ Function: (q) => q.skip(), ReturnStatement: (q) => void alternatives(q.node.argument, all) });
      groups.push(all);
    },
  });
  const drop = (n, why) => {
    if (plan.delete(n)) stats[why] = (stats[why] || 0) + 1;
  };
  const free = (name) => {
    const b = program.scope.getBinding(name);
    if (b) return local(importOf(program.scope, name)) === `${UI}/${name}.jsx`;
    return !program.scope.hasGlobal(name);
  };
  for (const [node, x] of [...plan]) {
    if (x.to !== nameOf.get(node) && !free(x.to)) drop(node, "nameTaken");
    if (x.join && !program.scope.hasBinding("joinClassNames")) drop(node, "noJoin");
  }
  // Two alternatives at one position are the same component afterwards exactly when they were before.
  const after = (n) => plan.get(n)?.to ?? nameOf.get(n);
  const renamed = (n) => plan.has(n) && plan.get(n).to !== nameOf.get(n);
  for (let changed = true; changed; ) {
    changed = false;
    for (const g of groups)
      for (let i = 0; i < g.length; i++)
        for (let j = i + 1; j < g.length; j++) {
          const [a, b] = [g[i], g[j]];
          if ((nameOf.get(a) === nameOf.get(b)) === (after(a) === after(b))) continue;
          for (const n of [a, b]) {
            if (!renamed(n)) continue;
            if (plan.get(n).to === "Box" && nameOf.get(n) === "div" && nameOf.get(a) === nameOf.get(b) && [a, b].every((x) => ["Box", "Stack"].includes(after(x)))) plan.get(n).to = "Stack";
            else if (nameOf.get(a) === nameOf.get(b) && after(a) === "Stack" && after(b) === "Stack") continue;
            else drop(n, "keptTogether");
            changed = true;
          }
        }
  }
  if (!plan.size) return { code, stats, used, made, leftovers };
  const wanted = new Set();
  for (const [node, { to, attributes, uses }] of plan) {
    const o = node.openingElement;
    record?.(o.name.name, o.attributes, to, attributes);
    o.attributes = attributes;
    if (o.name.name !== to) {
      stats[to] = (stats[to] || 0) + 1;
      wanted.add(to);
      o.name.name = to;
      if (node.closingElement) node.closingElement.name.name = to;
    } else stats.more = (stats.more || 0) + 1;
    uses.forEach((u) => used.add(u));
    made.add(to);
  }
  // Imports: drop the names nothing uses any more, add the components.
  program.scope.crawl();
  const mine = new Set([...Object.keys(ELEMENTS), "Transition", "TransitionChild", "Fragment", "joinClassNames"]);
  let anchor = null;
  for (const d of program.get("body")) {
    if (!d.isImportDeclaration()) continue;
    const before = d.node.specifiers.length;
    d.node.specifiers = d.node.specifiers.filter((s) => !mine.has(s.local.name) || program.scope.getBinding(s.local.name)?.referenced);
    if (before && !d.node.specifiers.length) d.remove();
    else anchor = d;
  }
  let up = path.posix.relative(dir, UI);
  if (!up.startsWith(".")) up = "./" + up;
  const add = [...wanted].filter((n) => !program.scope.hasBinding(n)).sort().map((n) => t.importDeclaration([t.importSpecifier(t.identifier(n), t.identifier(n))], t.stringLiteral(`${up}/${n}.jsx`)));
  if (anchor) anchor.insertAfter(add);
  else program.unshiftContainer("body", add);
  return { code: print(ast, code), stats, used, made, leftovers };
}

const CONST = (axis) => axis.replace(/[A-Z]/g, "_$&").toUpperCase();
const objectSource = (o) => `{ ${Object.entries(o).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(", ")} }`;
// Adds the options that are used to a component's own tables.
export function extendSource(code, additions) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const decl = (name) => ast.program.body.map((n) => (t.isExportNamedDeclaration(n) ? n.declaration : n)).find((n) => t.isVariableDeclaration(n) && n.declarations[0].id.name === name)?.declarations[0].init;
  const axes = decl("AXES");
  const key = (p) => p.key.name ?? String(p.key.value);
  const entry = (k, v) => t.objectProperty(t.isValidIdentifier(k) ? t.identifier(k) : t.stringLiteral(k), typeof v === "string" ? t.stringLiteral(v) : v);
  const at = () => ast.program.body.findIndex((n) => t.isVariableDeclaration(n) && n.declarations[0].id.name === "AXES");
  const names = new Set(ast.program.body.flatMap((n) => (t.isVariableDeclaration(n) ? [n.declarations[0].id.name] : t.isImportDeclaration(n) ? n.specifiers.map((s) => s.local.name) : [])));
  for (const [axis, v] of Object.entries(additions)) {
    const own = axes.properties.find((p) => key(p) === axis);
    if (typeof v === "string") axes.properties.push(entry(axis, v));
    else if (!own) {
      let name = CONST(axis);
      while (names.has(name)) name += "_OPTIONS";
      names.add(name);
      ast.program.body.splice(at(), 0, t.variableDeclaration("const", [t.variableDeclarator(t.identifier(name), t.objectExpression(Object.entries(v).map(([k, c]) => entry(k, c))))]));
      axes.properties.push(entry(axis, t.identifier(name)));
    } else {
      const target = t.isIdentifier(own.value) ? decl(own.value.name) : own.value;
      if (!t.isObjectExpression(target)) throw new Error(`looks: can't extend ${axis}`);
      target.properties.push(...Object.entries(v).map(([k, c]) => entry(k, c)));
    }
  }
  return print(ast, code);
}

export function loadTables(dir) {
  const out = {};
  for (const [name, added] of Object.entries(TABLES)) {
    const own = readTables(dir, name);
    const { all, fresh } = mergeTables(own, added);
    out[name] = { all, fresh, added, newAxes: new Set(Object.keys(added).filter((x) => !Object.hasOwn(own, x))), options: optionsOf(all) };
  }
  return out;
}

function writeComponents(dir, tables, used, made) {
  const file = (n) => path.join(dir, UI, n);
  const fresh = (name) => {
    if (fs.existsSync(file(name))) throw new Error(`looks: ${name} already exists`);
    return file(name);
  };
  for (const [name, { fresh: added, all }] of Object.entries(tables)) {
    const additions = {};
    for (const u of added) {
      const dot = u.indexOf(".");
      const [axis, choice] = [u.slice(0, dot), u.slice(dot + 1)];
      if (!used.has(`${name}.${axis}${choice ? "." + choice : ""}`)) continue;
      if (choice) (additions[axis] ??= {})[choice] = all[axis][choice];
      else additions[axis] = all[axis];
    }
    const src = file(`${name}.jsx`);
    const isNew = !fs.existsSync(src);
    if (isNew && !Object.keys(additions).length) continue;
    let code = isNew ? "const AXES = {};\n" : fs.readFileSync(src, "utf8");
    code = extendSource(code, additions);
    if (LOOKS_FILE[name]) {
      const cut = code.search(/^export function/m);
      const looks = (cut < 0 ? code : code.slice(0, cut)).replace(/^import \{ ordered \}.*\n/m, "").replace(/const AXES\b/, `export const ${LOOKS_NAME[name]}`);
      fs.writeFileSync(fresh(`${LOOKS_FILE[name]}.js`), looks);
      if (!isNew) fs.writeFileSync(src, `import { ordered } from "./ordered.js";\nimport { ${LOOKS_NAME[name]} } from "./${LOOKS_FILE[name]}.js";\n${code.slice(cut).replace(/\bAXES\b/g, LOOKS_NAME[name])}`);
    } else if (!isNew) fs.writeFileSync(src, code);
    else tables[name].source = code;
  }
  // The button that asks before it acts takes the looks of Button.
  const confirm = path.join(dir, "ui/ConfirmationButton.jsx");
  if (fs.existsSync(confirm)) {
    const code = fs.readFileSync(confirm, "utf8");
    if (code.split("<button").length !== 2 || code.split("</button>").length !== 2) throw new Error("looks: ConfirmationButton is not one button");
    fs.writeFileSync(confirm, `import { Button } from "../components/ui/Button.jsx";\n${code.replace("<button", "<Button").replace("</button>", "</Button>")}`);
  }
  // The themed button takes the few looks its calls add as props, too.
  if (tables.ThemedButton.source) {
    const at = path.join(dir, EXISTING.ThemedButton.file);
    const once = (code, from, to) => {
      if (code.split(from).length !== 2) throw new Error(`looks: ThemedButton has no single ${JSON.stringify(from)}`);
      return code.replace(from, () => to);
    };
    let code = fs.readFileSync(at, "utf8");
    code = once(code, "    className,\n    as:", "    as:");
    code = once(code, "    ...rest\n  },\n  ref,\n) {\n", "    ...props\n  },\n  ref,\n) {\n  const { className, rest } = ordered(props, THEMED_BUTTON_LOOKS);\n");
    fs.writeFileSync(at, `import { ordered } from "../components/ui/ordered.js";\nimport { THEMED_BUTTON_LOOKS } from "./themedButtonLooks.js";\n${code}`);
    fs.writeFileSync(at.replace("ThemedButton.jsx", "themedButtonLooks.js"), tables.ThemedButton.source.replace(/const AXES\b/, "// What a call can add to a themed button.\nexport const THEMED_BUTTON_LOOKS"));
  }
  for (const [name, e] of Object.entries(ELEMENTS)) {
    if (!e.of || !made.has(e.component)) continue;
    const shared = LOOKS_FILE[e.table];
    const axes = shared ? LOOKS_NAME[e.table] : "AXES";
    const own = e.component === e.table && !shared;
    if (!shared && !own) throw new Error(`looks: ${e.component} needs a looks file for ${e.table}`);
    const as = e.fixed ? " " + Object.entries(e.fixed).map(([k, v]) => `${k}="${v}"`).join(" ") : "";
    fs.writeFileSync(
      fresh(`${e.component}.jsx`),
      `import ${e.default ? name : `{ ${name} }`} from "${e.from}";\nimport { ordered } from "./ordered.js";\n${shared ? `import { ${axes} } from "./${shared}.js";\n` : ""}${own ? tables[e.table].source : ""}\n// ${e.doc}\n// Every other prop goes to ${name}.\nexport function ${e.component}(props) {\n  const { className, rest } = ordered(props, ${axes});\n  return <${name}${as} className={className} {...rest} />;\n}\n`,
    );
  }
  for (const [name, e] of Object.entries(ELEMENTS))
    if (e.base && made.has(e.component)) fs.writeFileSync(fresh(`${e.component}.jsx`), `import { ${e.base} } from "./${e.base}.jsx";\n\n// ${e.doc}\n// Every other prop goes to ${e.base}.\nexport function ${e.component}(props) {\n  return <${e.base} as="${name}" {...props} />;\n}\n`);
  if (made.has("Box")) fs.writeFileSync(fresh("Box.jsx"), `import { Stack } from "./Stack.jsx";\n\n// A block that lays out nothing itself: an overlay, a badge, a line of text.\n// Every other prop goes to Stack.\nexport function Box(props) {\n  return <Stack {...props} />;\n}\n`);
  for (const x of TRANSITIONS)
    if (made.has(x.name))
      fs.writeFileSync(fresh(`${x.name}.jsx`), `import { Fragment } from "react";\nimport { ${x.of} } from "${HEADLESS}";\n\n// ${x.doc}\n// Every other prop goes to ${x.of}.\nexport function ${x.name}(props) {\n  return <${x.of} as={Fragment} ${Object.entries(x.sets).map(([k, v]) => `${k}="${v}"`).join(" ")} {...props} />;\n}\n`);
}

export function run(dir, { dry = false } = {}) {
  const tables = loadTables(dir);
  const total = { files: 0 };
  const used = new Set();
  const made = new Set();
  const leftovers = [];
  const out = [];
  for (const rel of jsxFiles(dir)) {
    if (rel.startsWith(UI + "/")) continue;
    const file = path.join(dir, rel);
    const code = fs.readFileSync(file, "utf8");
    const r = looksFile(code, rel, tables);
    for (const [k, v] of Object.entries(r.stats)) total[k] = (total[k] || 0) + v;
    leftovers.push(...r.leftovers);
    if (r.code === code) continue;
    total.files++;
    r.used.forEach((x) => used.add(x));
    r.made.forEach((x) => made.add(x));
    out.push([file, r.code]);
  }
  if (dry) return { total, leftovers };
  for (const [file, code] of out) fs.writeFileSync(file, code);
  writeComponents(dir, tables, used, made);
  return total;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const dir = process.argv[2];
  if (!dir) throw new Error("usage: looks.mjs <modules dir>");
  console.log(JSON.stringify({ looks: run(dir) }));
}
