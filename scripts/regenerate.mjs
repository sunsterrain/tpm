import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { progress } from "./progress.mjs";
import { parseArgs } from "node:util";
import { createHash } from "node:crypto";
const {
  values: { input, output },
} = parseArgs({
  options: { input: { type: "string" }, output: { type: "string" } },
});
if (!input || !output)
  throw Error(
    "Usage: npm run recover -- --input ../src --output <new directory outside next-app>",
  );
const original = fs.realpathSync(input),
  project = fs.realpathSync(".");
const dest = path.join(
  fs.realpathSync(path.dirname(path.resolve(output))),
  path.basename(path.resolve(output)),
);
for (const protectedDir of [project, original])
  if (dest === protectedDir || dest.startsWith(protectedDir + path.sep))
    throw Error("Refusing to write inside project/input");
if (
  !fs.existsSync(
    path.join(original, "_next/static/FyICPhe88Xy1iSb6TIEv7/_buildManifest.js"),
  )
)
  throw Error("Unexpected export: this mapping is build-specific");
fs.mkdirSync(dest); // Atomic refusal if any prior run or user file is present.
const cwd = path.join(dest, "next-app");
fs.mkdirSync(cwd);
fs.symlinkSync(original, path.join(dest, "src"), "dir");
const copy = (src, to = src) =>
  fs.cpSync(src, path.join(cwd, to), {
    recursive: true,
    mode: fs.constants.COPYFILE_FICLONE,
    verbatimSymlinks: true,
  });
for (const item of [
  "package.json",
  "package-lock.json",
  "scripts",
  "source/pages",
  "source/next.config.mjs",
  "node_modules",
])
  copy(item);
copy("scripts/adapters", "source/modules");
fs.mkdirSync(path.join(cwd, "source/styles"));
const run = (...args) => {
  progress(args.filter((arg) => !arg.startsWith("-")).join(" "));
  execFileSync(process.execPath, args, {
    cwd,
    env: { ...process.env, RECOVERY_STAGE: cwd },
    stdio: "inherit",
  });
};
const step = (name, ...args) => run(`scripts/${name}.mjs`, ...args);
step("prepare");
run("--max-old-space-size=6500", "scripts/recover.mjs");
step("adjust");
run(
  "node_modules/prettier/bin/prettier.cjs",
  "--write",
  "--log-level",
  "warn",
  "source/modules",
);
const rename = (from, to) =>
  fs.renameSync(path.join(cwd, from), path.join(cwd, to));
rename("source/modules", "flat");
rename("source/recovery.json", "flat.json");
step("restore", "flat", "source/modules", "flat.json");
step("views", "source/modules");
step("simplify", "source/modules");
step("tidy", "source/modules");
step("check-tags", "flat", "source/modules");
// Native passes run after check-tags, which compares the pre-native tree.
step("unbag", "source/modules");
step("native-imports", "source/modules");
step("named-exports", "source/modules");
step("export-names", "source/modules");
step("tidy", "source/modules");
// Readability passes: statements instead of comma chains, JSX written the way a person writes it,
// then one formatting pass over the whole tree (prettier keeps JSX whitespace meaning).
step("statements", "source/modules");
step("jsx-natural", "source/modules");
step("components", "source/modules");
step("svg-icons", "source/modules");
// CommonJS module records the bundler kept (catalogs, model lists, translations) become plain declarations.
step("unwrap-cjs", "source/modules");
// Minifier literals (!0, !1, void 0, literal-first equality checks) back to plain code.
step("literals", "source/modules");
// Local names: renamed only where the code names them; alpha-check proves nothing but names changed.
fs.cpSync(path.join(cwd, "source/modules"), path.join(cwd, "pre-locals"), { recursive: true });
step("locals", "source/modules");
step("alpha-check", "pre-locals", "source/modules");
fs.rmSync(path.join(cwd, "pre-locals"), { recursive: true, force: true });
// Big modules lose their self-contained declarations to files of their own (see scripts/split.mjs).
step("split", "source/modules");
// What is still over a thousand lines is split by what its code is: class members, data tables,
// handlers, hub re-exports (extract-big), then JSX sections and hook runs (extract).
step("extract-big", "source/modules", "1000");
step("extract", "source/modules", "1000");
// Hubs still over a thousand lines read hook results as one object (scripts/objectify.mjs); the narrower
// interfaces let a second extract pass move more out.
step("objectify", "source/modules", "1000");
step("extract", "source/modules", "1000");
// The second extract returns new hook results to the hubs, so they are read as objects too.
step("objectify", "source/modules", "1000");
step("extract", "source/modules", "1000");
// `renderX({ ... })` helpers made by the views pass become `<X ... />` components
// (scripts/render-components.mjs); uses that do not qualify keep the call.
step("render-components", "source/modules");
// Small trees that repeat whole (a label over a muted hint, a red required star, a heading over a grey caption,
// a sort chevron) become shared components with identical output (scripts/shapes.mjs).
step("shapes", "source/modules");
// Leftover JSX runtime use: namespace Fragment tags and direct jsx()/jsxs() calls (scripts/jsx-runtime.mjs).
step("jsx-runtime", "source/modules");
// `(0, ns.name)(...)` calls on package namespaces become named imports (scripts/ns-calls.mjs).
step("ns-calls", "source/modules");
// Export tables the bundler left behind (`{ f: () => useChat }`) become plain named exports and imports
// (scripts/import-tables.mjs, names in scripts/table-names.json).
step("import-tables", "source/modules");
// npm libraries that were compiled into app chunks become package imports (scripts/bundled-packages.mjs).
step("bundled-packages", "source/modules");
// `(0, Api.name)(...)` on the app's own modules, when the function never reads `this` (scripts/local-calls.mjs).
step("local-calls", "source/modules");
// Repeated option sets on the UI primitives become named components in components/ui (scripts/presets.mjs).
step("presets", "source/modules");
// Raw elements styled by one shared class constant become components too (scripts/class-components.mjs).
step("class-components", "source/modules");
// Groups of elements that repeat across screens become components in components/blocks (scripts/blocks.mjs).
step("blocks", "source/modules");
// What the compiler wrote back into what people write: useState instead of React.useState, if instead of && chains, early constants (scripts/idioms.mjs).
step("idioms", "source/modules");
// Readable names for variables, props, components and files, partly from scripts/hand-names.json (scripts/give-names.mjs).
step("give-names", "source/modules", "source/pages");
// One joinClassNames, icons from @heroicons/react, no leftover empty imports (scripts/shared-helpers.mjs).
step("shared-helpers", "source/modules");
// The English text next to each message id, as a comment (scripts/message-comments.mjs).
step("message-comments", "source/modules");
// Names chosen by reading the finished code (scripts/hand-locals.mjs).
step("hand-locals", "source/modules");
run(
  "node_modules/prettier/bin/prettier.cjs",
  "--write",
  "--log-level",
  "warn",
  "source/modules",
);
// Long class lists and raw menus, popovers, inputs and rows become component props (scripts/looks.mjs, names in
// scripts/looks-table.mjs). It reads formatted code, so it runs between two prettier passes.
step("looks", "source/modules");
run(
  "node_modules/prettier/bin/prettier.cjs",
  "--write",
  "--log-level",
  "warn",
  "source/modules",
);
// Elements with a long list of looks get a name: shared ones in components/, one-offs in <File>Elements.jsx
// (scripts/pieces.mjs, names in scripts/pieces.json).
step("pieces", "source/modules");
run(
  "node_modules/prettier/bin/prettier.cjs",
  "--write",
  "--log-level",
  "warn",
  "source/modules",
);
// What the bundler folded together is taken apart: comma chains, functions called on the spot, lazy module wrappers
// (scripts/unbundle.mjs, names in scripts/unbundle.json).
step("unbundle", "source/modules");
run(
  "node_modules/prettier/bin/prettier.cjs",
  "--write",
  "--log-level",
  "warn",
  "source/modules",
);
// Values, props and list entries are named after what they hold: the text they show, where they come from, what they are
// passed to (scripts/plain-names.mjs with scripts/message-names.mjs, hand choices in scripts/plain-names.json).
run("--max-old-space-size=6500", "scripts/plain-names.mjs", "source/modules");
run(
  "node_modules/prettier/bin/prettier.cjs",
  "--write",
  "--log-level",
  "warn",
  "source/modules",
);
step("check-tree", "source/modules");
step("orphans", "source", "--strict");
rename("source/modules/index.json", "source/recovery.json");
run("node_modules/next/dist/bin/next", "build", "source");
step("parity");
const hash = createHash("sha256");
// .DS_Store is OS metadata and is excluded (see scripts/digest.mjs).
for (const rel of [
  "modules",
  "pages",
  "public",
  "styles",
  "next.config.mjs",
  "recovery.json",
]) {
  const folder = path.join(cwd, "source", rel);
  const names = fs.statSync(folder).isDirectory()
    ? fs.readdirSync(folder, { recursive: true }).sort()
    : [""];
  for (const name of names) {
    const f = path.join(folder, name);
    if (path.basename(name) !== ".DS_Store" && fs.statSync(f).isFile())
      hash.update(rel + "/" + name + "\0").update(fs.readFileSync(f));
  }
}
const digest = hash.digest("hex");
fs.writeFileSync(path.join(dest, "verified.sha256"), digest + "\n");
console.log("Verified candidate:", cwd, digest);
