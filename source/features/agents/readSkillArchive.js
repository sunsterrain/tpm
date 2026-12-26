import {
  readSkillZip,
  readSkillManifest,
  applyManifestOverrides,
} from "./skillArchiveUtilitiesHelpers.js";
import { readSkillFolder } from "./readSkillFolder.js";

function getSkillPrefix(items) {
  if (items.length === 0) return "";
  const parts = items[0].split("/");
  if (parts.length < 2) return "";
  const rootFolder = parts[0];
  return items.every(
    (item) => item === rootFolder || item.startsWith(rootFolder + "/"),
  )
    ? rootFolder + "/"
    : "";
}

export const readSkillArchive = async ({ file }) => {
  const { inputZip, allPaths } = await readSkillZip(file);
  const skillPrefix = getSkillPrefix(allPaths);
  const skillManifest = await readSkillManifest(inputZip);
  if (allPaths.includes(`${skillPrefix}SKILL.md`)) {
    const folderName = skillPrefix
      ? skillPrefix.replace(/\/$/, "")
      : (file.name || "").replace(/\.zip$/i, "");
    return [
      applyManifestOverrides(
        await readSkillFolder({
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
        .map((path) => path.slice(skillPrefix.length))
        .filter((item) => item.endsWith("/SKILL.md"))
        .map((item) => item.slice(0, -9)),
    ),
  ];
  const SKILLS_FOLDER = "skills/";
  const skillPaths = allPaths.some((path) =>
    path.slice(skillPrefix.length).startsWith(SKILLS_FOLDER),
  )
    ? skillFolderPaths.filter((skillFolderPath) => {
        if (!skillFolderPath.startsWith(SKILLS_FOLDER)) return false;
        const skillFolderName = skillFolderPath.slice(SKILLS_FOLDER.length);
        return skillFolderName.length > 0 && !skillFolderName.includes("/");
      })
    : skillFolderPaths.filter(
        (skillFolderPath) =>
          skillFolderPath.length > 0 && !skillFolderPath.includes("/"),
      );
  if (skillPaths.length === 0)
    throw Error(
      'No SKILL.md found in the zip. Expected a SKILL.md at the root, inside subfolders under a "skills/" folder, or directly in top-level subfolders.',
    );
  const skillArchive = [];
  for (const item of skillPaths) {
    try {
      skillArchive.push(
        applyManifestOverrides(
          await readSkillFolder({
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
