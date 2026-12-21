import {
  readSkillZip,
  readSkillManifest,
  applyManifestOverrides,
} from "../SkillArchiveUtilities.jsx";
import { handleInputZipAllPaths } from "./handleInputZipAllPaths.jsx";
export const handleFile2 = async ({ file }) => {
  let { inputZip, allPaths } = await readSkillZip(file),
    n = ((e) => {
      if (0 === e.length) return "";
      let t = e[0].split("/");
      if (t.length < 2) return "";
      let r = t[0];
      return e.every((e) => e === r || e.startsWith(r + "/")) ? r + "/" : "";
    })(allPaths),
    l = await readSkillManifest(inputZip);
  if (allPaths.includes(`${n}SKILL.md`)) {
    let o = n ? n.replace(/\/$/, "") : (file.name || "").replace(/\.zip$/i, "");
    return [
      applyManifestOverrides(
        await handleInputZipAllPaths({
          inputZip,
          allPaths,
          skillPrefix: n,
          folderName: o,
        }),
        l,
      ),
    ];
  }
  let o = [
      ...new Set(
        allPaths
          .map((e) => e.slice(n.length))
          .filter((e) => e.endsWith("/SKILL.md"))
          .map((e) => e.slice(0, -9)),
      ),
    ],
    i = "skills/",
    s = allPaths.some((e) => e.slice(n.length).startsWith(i))
      ? o.filter((e) => {
          if (!e.startsWith(i)) return !1;
          let t = e.slice(i.length);
          return t.length > 0 && !t.includes("/");
        })
      : o.filter((e) => e.length > 0 && !e.includes("/"));
  if (0 === s.length)
    throw Error(
      'No SKILL.md found in the zip. Expected a SKILL.md at the root, inside subfolders under a "skills/" folder, or directly in top-level subfolders.',
    );
  let a = [];
  for (let e of s)
    try {
      a.push(
        applyManifestOverrides(
          await handleInputZipAllPaths({
            inputZip,
            allPaths,
            skillPrefix: `${n}${e}/`,
            folderName: e.split("/").pop(),
          }),
          l,
        ),
      );
    } catch (error) {
      console.warn(`Skipping skill folder "${e}": ${error?.message || error}`);
    }
  if (0 === a.length) throw Error("No valid skills found in the zip file.");
  return a;
};
