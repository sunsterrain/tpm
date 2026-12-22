import {
  readSkillZip,
  readSkillManifest,
  applyManifestOverrides,
} from "../SkillArchiveUtilities.jsx";
import { handleInputZipAllPaths } from "./handleInputZipAllPaths.jsx";
const readSkillArchive = async ({ file }) => {
  let { inputZip, allPaths } = await readSkillZip(file),
    text = ((items) => {
      if (items.length === 0) return "";
      let parts = items[0].split("/");
      if (parts.length < 2) return "";
      let part = parts[0];
      return items.every((item) => item === part || item.startsWith(part + "/"))
        ? part + "/"
        : "";
    })(allPaths),
    skillManifest = await readSkillManifest(inputZip);
  if (allPaths.includes(`${text}SKILL.md`)) {
    let value = text
      ? text.replace(/\/$/, "")
      : (file.name || "").replace(/\.zip$/i, "");
    return [
      applyManifestOverrides(
        await handleInputZipAllPaths({
          inputZip,
          allPaths,
          skillPrefix: text,
          folderName: value,
        }),
        skillManifest,
      ),
    ];
  }
  let items2 = [
      ...new Set(
        allPaths
          .map((allPath) => allPath.slice(text.length))
          .filter((item) => item.endsWith("/SKILL.md"))
          .map((item) => item.slice(0, -9)),
      ),
    ],
    list = "skills/",
    items3 = allPaths.some((allPath) =>
      allPath.slice(text.length).startsWith(list),
    )
      ? items2.filter((item) => {
          if (!item.startsWith(list)) return false;
          let sliced = item.slice(list.length);
          return sliced.length > 0 && !sliced.includes("/");
        })
      : items2.filter((item) => item.length > 0 && !item.includes("/"));
  if (items3.length === 0)
    throw Error(
      'No SKILL.md found in the zip. Expected a SKILL.md at the root, inside subfolders under a "skills/" folder, or directly in top-level subfolders.',
    );
  let items4 = [];
  for (let item of items3)
    try {
      items4.push(
        applyManifestOverrides(
          await handleInputZipAllPaths({
            inputZip,
            allPaths,
            skillPrefix: `${text}${item}/`,
            folderName: item.split("/").pop(),
          }),
          skillManifest,
        ),
      );
    } catch (error) {
      console.warn(
        `Skipping skill folder "${item}": ${error?.message || error}`,
      );
    }
  if (items4.length === 0)
    throw Error("No valid skills found in the zip file.");
  return items4;
};
export { readSkillArchive };
