import {
  readSkillZip,
  readSkillManifest,
  applyManifestOverrides,
} from "../SkillArchiveUtilities.jsx";
import { handleInputZipAllPaths } from "./handleInputZipAllPaths.jsx";
const readSkillArchive = async ({ file }) => {
  const { inputZip, allPaths } = await readSkillZip(file);
  const skillPrefix = ((items) => {
    if (items.length === 0) return "";
    const parts = items[0].split("/");
    if (parts.length < 2) return "";
    const part = parts[0];
    return items.every((item) => item === part || item.startsWith(part + "/"))
      ? part + "/"
      : "";
  })(allPaths);
  const skillManifest = await readSkillManifest(inputZip);
  if (allPaths.includes(`${skillPrefix}SKILL.md`)) {
    const folderName = skillPrefix
      ? skillPrefix.replace(/\/$/, "")
      : (file.name || "").replace(/\.zip$/i, "");
    return [
      applyManifestOverrides(
        await handleInputZipAllPaths({
          inputZip,
          allPaths,
          skillPrefix,
          folderName,
        }),
        skillManifest,
      ),
    ];
  }
  const skillFolderPaths = [
    ...new Set(
      allPaths
        .map((allPath) => allPath.slice(skillPrefix.length))
        .filter((item) => item.endsWith("/SKILL.md"))
        .map((item) => item.slice(0, -9)),
    ),
  ];
  const list = "skills/";
  const skillPaths = allPaths.some((allPath) =>
    allPath.slice(skillPrefix.length).startsWith(list),
  )
    ? skillFolderPaths.filter((item) => {
        if (!item.startsWith(list)) return false;
        const sliced = item.slice(list.length);
        return sliced.length > 0 && !sliced.includes("/");
      })
    : skillFolderPaths.filter((item) => item.length > 0 && !item.includes("/"));
  if (skillPaths.length === 0)
    throw Error(
      'No SKILL.md found in the zip. Expected a SKILL.md at the root, inside subfolders under a "skills/" folder, or directly in top-level subfolders.',
    );
  const skillArchive = [];
  for (const item of skillPaths) {
    try {
      skillArchive.push(
        applyManifestOverrides(
          await handleInputZipAllPaths({
            inputZip,
            allPaths,
            skillPrefix: `${skillPrefix}${item}/`,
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
  }
  if (skillArchive.length === 0)
    throw Error("No valid skills found in the zip file.");
  return skillArchive;
};
export { readSkillArchive };
