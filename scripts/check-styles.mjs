// Compiles the app's styles (Tailwind and our own CSS) and compares them with the
// stylesheets TypingMind ships, one selector at a time.
//
//   npm run check-styles              compare with ../src
//   npm run check-styles -- <folder>  compare with another copy of the original
//
// It fails when a class the code uses has lost its style, when a style has changed,
// when there is a style the original doesn't have, or when two styles that set the
// same property have swapped places.
import autoprefixer from "autoprefixer";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { transform } from "lightningcss";
import postcss from "postcss";
import tailwindcss from "tailwindcss";

const require = createRequire(import.meta.url);
const project = path.resolve(import.meta.dirname, "..");
const original = path.resolve(process.argv[2] || path.join(project, "../src"));

/** The shipped stylesheets, in the order the pages load them. */
const shippedStylesheets = [
  "2vgfmie13p-d3", // tooltips and the message editor
  "3qd26821xv_hk", // Tailwind and the app's own CSS
  "2cvxhhfyty1gk", // the Inter font
  "39599kjvy1iyq", // a carousel library that no page uses
  "2k4d71vy9bl0p", // KaTeX
];

/** Differences that are meant to be there, with the reason. */
const expected = new Map([
  ["body", "the font variable was on a generated class name"],
  ["#navbar", "it was a <style> tag that a component added to the page"],
  ["@media (width<=768px) :root", "only an animation that nothing uses needs it"],
  ["@media (width<=640px) :root", "only an animation that nothing uses needs it"],
  ["textarea[dir=auto]:-moz-placeholder-shown", "for Firefox versions the app doesn't support"],
  ["input[dir=auto]:-moz-placeholder-shown", "for Firefox versions the app doesn't support"],
  ["@keyframes pop-in 0%", "menus pop in with an animation, see PopTransition.tsx"],
  [".animate-pop-in", "menus pop in with an animation, see PopTransition.tsx"],
  [":root", "only an animation that nothing uses needs --typing-animation-width"],
]);

/** Next.js 16's own browser targets. */
const targets = {
  chrome: 111 << 16,
  edge: 111 << 16,
  firefox: 111 << 16,
  safari: (16 << 16) | (4 << 8),
};

/** Writes every value the same way, so only real differences are left. */
function normalize(css) {
  const { code } = transform({
    filename: "styles.css",
    code: Buffer.from(css),
    minify: true,
    targets,
    errorRecovery: true,
  });
  return postcss.parse(code.toString());
}

/** ":is(a, b), c" means the same as "a, b, c", unless something follows the ":is()". */
function splitSelectors(selector) {
  return postcss.list.comma(selector).flatMap((part) => {
    const inner = part.match(/^:is\((.*)\)$/)?.[1];
    return inner && !/\).*\(/.test(inner) ? postcss.list.comma(inner) : [part];
  });
}

/** One entry per selector (or keyframe step, or font): its place and its declarations. */
function readStyles(css) {
  const styles = new Map();
  let position = 0;
  const add = (key, declarations) => {
    const style = styles.get(key) || { declarations: new Map() };
    style.position = position++;
    for (const { prop, value, important } of declarations) {
      style.declarations.delete(prop);
      style.declarations.set(prop, value.replaceAll(", ", ",") + (important ? " !important" : ""));
    }
    styles.set(key, style);
  };
  normalize(css).walkRules((rule) => {
    const conditions = [];
    for (let parent = rule.parent; parent?.type === "atrule"; parent = parent.parent) {
      conditions.unshift(`@${parent.name} ${parent.params}`);
    }
    const declarations = rule.nodes.filter((node) => node.type === "decl");
    for (const selector of splitSelectors(rule.selector)) {
      add([...conditions, selector].join(" "), declarations);
    }
  });
  return new Map([...styles].sort(([, a], [, b]) => a.position - b.position));
}

async function compileStyles() {
  const source = path.join(project, "source");
  const page = fs.readFileSync(path.join(source, "pages/_app.jsx"), "utf8");
  const stylesheets = [...page.matchAll(/import "([^"]+\.css)"/g)].map(([, name]) =>
    name.startsWith(".") ? path.join(source, "pages", name) : require.resolve(name),
  );
  const processor = postcss([
    tailwindcss({ config: path.join(source, "tailwind.config.mjs") }),
    autoprefixer,
  ]);
  const compiled = [];
  for (const from of stylesheets) {
    compiled.push((await processor.process(fs.readFileSync(from, "utf8"), { from })).css);
  }
  return compiled.join("\n");
}

function listSourceFiles() {
  const folders = ["application", "features", "i18n", "pages", "services", "shared"];
  return folders.flatMap((folder) =>
    fs
      .readdirSync(path.join(project, "source", folder), { recursive: true })
      .filter((name) => /\.[jt]sx?$/.test(name))
      .map((name) => path.join(project, "source", folder, name)),
  );
}

/** The words in each source file; every class name in use is one of them. */
function readSourceWords() {
  return listSourceFiles()
    .map((file) => fs.readFileSync(file, "utf8"))
    .map((code) => new Set(code.split(/[\s"'`<>=;,]+|(?<![\w\]])\{|\}/)));
}

/**
 * Class names put together while the app runs, like `w-[${size}px]`. Tailwind only finds
 * names that are written out, so such an element would have no style.
 */
function readBuiltClassNames() {
  const escape = (text) => text.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
  return listSourceFiles()
    .filter((file) => /\.[jt]sx$/.test(file))
    .flatMap((file) =>
      [...fs.readFileSync(file, "utf8").matchAll(/([\w:/.-]+-\[?)\$\{[^{}]*\}([\w%.-]*\]?)/g)].map(
        ([, start, end]) => ({ file, pattern: new RegExp(`^${escape(start)}.+${escape(end)}$`) }),
      ),
    );
}

const classesIn = (selector) =>
  [...selector.replace(/\\3(\d) /g, "$1").matchAll(/\.((?:\\.|[\w-])+)/g)].map(([, name]) =>
    name.replaceAll("\\", ""),
  );

const chunks = path.join(original, "_next/static/chunks");
if (!fs.existsSync(chunks)) {
  console.error(`The original app isn't in ${original}. Give its folder after "--".`);
  process.exit(1);
}
const shipped = readStyles(
  shippedStylesheets
    .map((name) => fs.readFileSync(path.join(chunks, `${name}.css`), "utf8"))
    .join("\n"),
);
const ours = readStyles(await compileStyles());

const files = readSourceWords();
const words = new Set(files.flatMap((file) => [...file]));
const isUsed = (key) => {
  if (key.startsWith("@keyframes")) return false;
  const classes = classesIn(key.replace(/^(@\w+ [^.]*?(?=[.#[:]))/, ""));
  return classes.every((name) => words.has(name));
};
const describe = ({ declarations }) =>
  [...declarations]
    .map(([property, value]) => `${property}: ${value}`)
    .sort()
    .join("; ");

const problems = [];
let unused = 0;
const builtClassNames = readBuiltClassNames();
for (const [key, style] of shipped) {
  const own = ours.get(key);
  if (!own) {
    if (isUsed(key)) problems.push([key, `missing: ${describe(style)}`]);
    else {
      unused++;
      const built = classesIn(key).flatMap((name) =>
        builtClassNames.filter(({ pattern }) => pattern.test(name)),
      );
      for (const { file } of built) {
        const place = path.relative(project, file);
        problems.push([key, `missing: ${place} builds this class name, write it out in full`]);
      }
    }
  } else if (describe(own) !== describe(style)) {
    problems.push([key, `was: ${describe(style)}\n    now: ${describe(own)}`]);
  }
}
for (const [key, style] of ours) {
  if (!shipped.has(key)) problems.push([key, `not in the original: ${describe(style)}`]);
}

// Later rules win, so two rules that set the same property have to keep their order. It
// only matters when one element can have both, so when one file uses the classes of both.
const byProperty = new Map();
for (const [key, { declarations }] of ours) {
  if (!shipped.has(key) || key.startsWith("@keyframes")) continue;
  const rule = {
    key,
    position: shipped.get(key).position,
    classes: classesIn(key.split(" ").at(-1)),
  };
  for (const property of declarations.keys()) {
    const earlier = byProperty.get(property) || [];
    for (const other of earlier) {
      const names = [...rule.classes, ...other.classes];
      if (
        other.position > rule.position &&
        files.some((file) => names.every((name) => file.has(name)))
      ) {
        problems.push([key, `${property} now comes after ${other.key}, it was before it`]);
      }
    }
    byProperty.set(property, [...earlier, rule]);
  }
}

const unexpected = problems.filter(([key]) => !expected.has(key));
for (const [key, problem] of unexpected) console.log(`${key}\n    ${problem}`);
console.log(
  `${shipped.size - unused} styles compared, ${unused} unused ones left out, ` +
    `${unexpected.length} differences.`,
);
process.exit(unexpected.length ? 1 : 0);
