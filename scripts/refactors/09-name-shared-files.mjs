// Names the files that plan 08 made: after their export when there is one, otherwise after what they hold.
import path from "node:path";
import { openProject, moveFiles } from "../refactor.mjs";
const project = openProject("source");
const moves = new Map();
const taken = new Set(project.present);
for (const file of project.present) {
  if (!/(Shared\.js|Pieces\.jsx)$/.test(file)) continue;
  const statements = project.read(file).body.filter((s) => s.names.length);
  const exported = statements.filter((s) => /^export /.test(s.text)).flatMap((s) => s.names);
  const functions = statements.filter((s) => /^(export )?(async )?function|=\s*(async )?(\([^)]*\)|\w+)\s*=>/.test(s.text.slice(0, 300))).length;
  const base = path.basename(file).replace(/(Shared)*\.js$|Pieces\.jsx$/, "");
  const name = exported.length === 1 ? exported[0] + path.extname(file)
    : file.endsWith("Pieces.jsx") ? base + "Elements.jsx"
    : base + (functions === 0 ? "Constants.js" : "Helpers.js");
  const to = path.posix.join(path.dirname(file), name.replace("ElementsElements", "Elements"));
  if ([...taken].some((f) => f.toLowerCase() === to.toLowerCase())) { console.log("kept", file, to); continue; }
  taken.add(to);
  moves.set(file, to);
}
await project.save();
await moveFiles("source", moves);
console.log([...moves.values()].map((f) => path.basename(f)).join(" "));
