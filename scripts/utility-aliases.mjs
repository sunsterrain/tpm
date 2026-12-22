// Binding-aware rename of ChatUtilities export-table members.
// A property is renamed only when its object provably holds the ChatUtilities
// export table: the import of `ChatUtilitiesApi` from ChatUtilities.jsx, the
// table binding inside ChatUtilities itself, or a never-reassigned `var y = x`
// alias chain ending in one of those. The spelling of the alias is irrelevant,
// shadowing is respected through scope lookup, and reassigned bindings are left
// alone because their value is not known statically.
import traverse from "@babel/traverse";
import * as t from "@babel/types";

const walk = traverse.default;
export const TABLE = "ChatUtilitiesApi";
const isUtilitiesSource = (s) => /(^|\/)ChatUtilities\.jsx$/.test(s);

export function holdsUtilities(b, base, seen = new Set()) {
  if (!b || seen.has(b)) return false;
  seen.add(b);
  // Inside ChatUtilities the table itself is declared and then assigned once.
  if (base === "ChatUtilities" && b.identifier.name === TABLE && b.scope.path.isProgram()) return true;
  if (b.constantViolations.length) return false; // reassigned: value unknown
  if (b.path.isImportSpecifier()) {
    const imported = b.path.node.imported;
    return (imported.name ?? imported.value) === TABLE && isUtilitiesSource(b.path.parent.source.value);
  }
  if (b.path.isVariableDeclarator() && t.isIdentifier(b.path.node.id) && t.isIdentifier(b.path.node.init))
    return holdsUtilities(b.path.scope.getBinding(b.path.node.init.name), base, seen);
  return false;
}

const staticKey = (node, computed) =>
  !computed && t.isIdentifier(node) ? node.name : t.isStringLiteral(node) ? node.value : null;

// Renames members in place; returns counts by access form.
export function renameUtilityMembers(ast, base, utilityNames) {
  const stats = { member: 0, optional: 0, computed: 0, destructured: 0 };
  const target = (p, name) => holdsUtilities(p.scope.getBinding(name), base);
  const renameKey = (node, computed, form) => {
    const k = staticKey(node, computed);
    if (k == null || !Object.hasOwn(utilityNames, k)) return null;
    stats[form]++;
    return utilityNames[k];
  };
  const visitMember = (p) => {
    const n = p.node;
    if (!t.isIdentifier(n.object) || !target(p, n.object.name)) return;
    const next = renameKey(n.property, n.computed, n.computed ? "computed" : n.optional ? "optional" : "member");
    if (next == null) return;
    if (n.computed) n.property = t.stringLiteral(next);
    else n.property.name = next;
  };
  const visitPattern = (pattern, init, p) => {
    if (!t.isObjectPattern(pattern) || !t.isIdentifier(init) || !target(p, init.name)) return;
    for (const prop of pattern.properties) {
      if (!t.isObjectProperty(prop)) continue;
      const next = renameKey(prop.key, prop.computed, "destructured");
      if (next == null) continue;
      // `{ BU }` becomes `{ getMessageText: BU }`: the local name is kept.
      prop.key = prop.computed ? t.stringLiteral(next) : t.identifier(next);
      prop.shorthand = false;
    }
  };
  walk(ast, {
    MemberExpression: visitMember,
    OptionalMemberExpression: visitMember,
    VariableDeclarator(p) {
      visitPattern(p.node.id, p.node.init, p);
    },
    AssignmentExpression(p) {
      if (p.node.operator === "=") visitPattern(p.node.left, p.node.right, p);
    },
  });
  return stats;
}

// PascalCase for generated names. Empty words are dropped, so an unknown
// vendor name gives "" (and a caller fallback), never the string "undefined".
export const pascal = (x) =>
  String(x)
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/ +/)
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join("");

// Turbopack's duplicate import aliases flatten to `module3572872 = module357287`
// (the trailing digit is an alias counter, not part of a module id). Follow the
// never-reassigned program-scope `var x = y` chain to the `depN` it really names.
export function aliasedModule(main, b, seen = new Set()) {
  if (!b || seen.has(b) || b.constantViolations.length) return;
  seen.add(b);
  const init = b.path.isVariableDeclarator() && b.path.node.init;
  if (!t.isIdentifier(init)) return;
  const m = init.name.match(/^(dep|module)(\d+)$/),
    next = main.getBinding(init.name);
  if (!m || !next || next.scope !== main) return;
  return aliasedModule(main, next, seen) ?? (m[1] === "dep" ? m[2] : undefined);
}
