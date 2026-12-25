// Breaks import loops of one kind: a large file keeps small helpers that its own child components
// import back. The helpers move next to it: icons and small elements to <Name>Icons.jsx, plain values
// and functions to <name>Shared.js. Texts that every feature repeated get one shared declaration first.
import path from "node:path";
import { openProject } from "../refactor.mjs";
import { analyse } from "../architecture.mjs";

const project = openProject("source");
const body = (file) => project.read(file).body;
const find = (key) => {
  const found = [];
  for (const file of project.present) {
    if (!/\.jsx?$/.test(file) || /^(pages|public|i18n\/messages)\//.test(file)) continue;
    for (const s of body(file)) if (s.names.length === 1 && key.test(s.text)) found.push([file, s.names[0]]);
  }
  return found;
};
const messages = "shared/constants/errorMessages.js";
for (const [id, name, comment] of [
  ["fWsBTs", "somethingWentWrongMessage", "Something went wrong. Please try again."],
  ["lkE00_", "tryAgainLaterMessage", "Something went wrong. Please try again later."],
  ["x2knav", "networkTroubleMessage"],
  ["MLMCnb", "couldNotConnectToApiFromMessage"],
]) {
  const copies = find(new RegExp(`^(export )?const [\\w$]+ = \\{\\s*id: "${id}"`));
  const text = body(copies[0][0]).find((s) => s.names[0] === copies[0][1]).text.replace(/^export /, "").replace(copies[0][1], name);
  const rest = copies.filter(([file]) => file !== messages);
  project.unify(rest, messages, name, text);
  console.log(name, rest.length, "copies became one");
}
// Package names that a file passes on: import them from the package.
let direct = 0;
for (const file of [...project.present]) if (/^features\//.test(file)) direct += project.bypass(file, (name, e) => !(e.src ?? "").startsWith("@/") && !(project.read(file).imports.get(e.local)?.src ?? "").startsWith("@/"), true).length;
console.log(direct, "package names imported from their package");
await project.save();

for (let round = 0; round < 4; round++) {
  const plan = openProject("source");
  const { loops } = analyse("source");
  let moved = 0;
  for (const loop of loops) {
    const mates = new Set(loop);
    for (const hub of loop) {
      const source = plan.read(hub);
      const own = new Map(source.body.flatMap((s) => s.names.map((n) => [n, s])));
      const wanted = new Set();
      for (const mate of loop) if (mate !== hub) for (const e of plan.read(mate).imports.values()) if (e.src === "@/" + hub && own.has(e.imported)) wanted.add(e.imported);
      const chosen = new Set();
      for (const name of wanted) {
        // What the name needs from this file comes along, unless that leads back into the loop.
        const group = new Set();
        const queue = [own.get(name)];
        let clean = true;
        while (queue.length && clean) {
          const s = queue.pop();
          if (group.has(s)) continue;
          group.add(s);
          plan.uses(s).forEach((n) => {
            const src = source.imports.get(n)?.src;
            if (src && mates.has(src.slice(2))) clean = false;
            if (own.has(n)) queue.push(own.get(n));
          });
        }
        if (clean) for (const s of group) chosen.add(s);
      }
      const rest = source.body.filter((s) => s.names.length && !chosen.has(s));
      if (!chosen.size || !rest.length) continue;
      const base = path.basename(hub).replace(/\.jsx?$/, "").replace(/^use(?=[A-Z])/, "");
      const isView = (s) => /<\w|<>|GenIcon/.test(s.text);
      const groups = { Icons: [...chosen].filter(isView), Shared: [...chosen].filter((s) => !isView(s)) };
      for (const [kind, statements] of Object.entries(groups)) {
        if (!statements.length) continue;
        const iconsOnly = statements.every((s) => /Icon|Indicator/.test(s.names[0]));
        const file = kind === "Icons" ? `${base}${iconsOnly ? "Icons" : "Pieces"}.jsx` : `${base[0].toLowerCase()}${base.slice(1)}Shared.js`;
        plan.move(hub, statements.flatMap((s) => s.names), path.posix.join(path.dirname(hub), file));
        moved += statements.length;
      }
    }
  }
  await plan.save();
  console.log("round", round + 1, "moved", moved, "loops before", loops.length, "largest", Math.max(...loops.map((l) => l.length)));
  if (!moved) break;
}

// Two functions that call each other belong in one file.
const last = openProject("source");
last.move("services/sync/mergeResponses.js", ["mergeResponses"], "services/sync/mergeMessages.js");
await last.save();
