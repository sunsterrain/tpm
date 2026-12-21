import './stage-only.mjs';
import fs from "node:fs";
const folder = "source/modules/",
  keep = new Set(
    Object.values(
      JSON.parse(fs.readFileSync("source/recovery.json")).modules,
    ).map((x) => x.name + ".jsx"),
  );
for (const f of fs.readdirSync(folder))
  if (
    !keep.has(f) &&
    fs.readFileSync(folder + f, "utf8").startsWith("// Application module ")
  )
    fs.unlinkSync(folder + f);
