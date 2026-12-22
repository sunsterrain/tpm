import "../SkillArchiveUtilities.jsx";
import { loadJSZip } from "../../ChatUtilities.jsx";
import {
  parseSkillFrontmatter,
  validateSkillFrontmatter,
  isInvalidSkillPathSegment,
  isValidSkillResourcePath,
  MAX_SKILL_RESOURCE_FILES,
  MAX_SKILL_RESOURCE_BYTES,
  ChatUtilities,
  getMimeTypeForPath,
  buildSkillCatalogueEntry,
} from "../../ChatUtilities.jsx";
export const handleInputZipAllPaths = async ({
  inputZip,
  allPaths,
  skillPrefix,
  folderName,
}) => {
  const value = inputZip.file(`${skillPrefix}SKILL.md`);
  if (!value)
    throw Error(
      skillPrefix
        ? `Missing SKILL.md at "${skillPrefix}".`
        : "No SKILL.md found at the root of the zip. Make sure the archive contains a SKILL.md file.",
    );
  const value2 = await value.async("string");
  const { frontmatter, body } = parseSkillFrontmatter(value2);
  const validateSkillFrontmatterResult = validateSkillFrontmatter(frontmatter, {
    dirName: folderName,
  });
  if (!validateSkillFrontmatterResult.ok)
    throw Error(
      `SKILL.md is invalid: ${validateSkillFrontmatterResult.errors.join(" ")}`,
    );
  const text = folderName ? `Skill "${folderName}"` : "The .zip";
  const value3 = new (await loadJSZip())();
  const resourcesIndex = [];
  let number = 0;
  for (const allPath of allPaths) {
    if (!allPath.startsWith(skillPrefix)) continue;
    const sliced = allPath.slice(skillPrefix.length);
    if (
      !sliced ||
      sliced === "SKILL.md" ||
      sliced
        .split("/")
        .some((slicedPart) => isInvalidSkillPathSegment(slicedPart)) ||
      !isValidSkillResourcePath(sliced)
    )
      continue;
    if (resourcesIndex.length >= MAX_SKILL_RESOURCE_FILES)
      throw Error(
        `${text} has more than ${MAX_SKILL_RESOURCE_FILES} resource files. Trim the bundle and try again.`,
      );
    const value4 = await inputZip.file(allPath).async("uint8array");
    if (value4.byteLength > MAX_SKILL_RESOURCE_BYTES)
      throw Error(
        `Resource "${sliced}" is ${value4.byteLength} bytes — the per-file limit is ${MAX_SKILL_RESOURCE_BYTES}.`,
      );
    if ((number += value4.byteLength) > ChatUtilities)
      throw Error(
        `${text} exceeds the ${ChatUtilities}-byte total resource limit. Trim the bundle and try again.`,
      );
    value3.file(sliced, value4);
    resourcesIndex.push({
      path: sliced,
      mimeType: getMimeTypeForPath(sliced),
      size: value4.byteLength,
    });
  }
  const repackagedBlob =
    resourcesIndex.length > 0
      ? await value3.generateAsync({
          type: "blob",
          mimeType: "application/zip",
          compression: "DEFLATE",
          compressionOptions: {
            level: 6,
          },
        })
      : null;
  return {
    catalogueEntry: buildSkillCatalogueEntry({
      frontmatter,
      body,
      resourcesIndex,
    }),
    repackagedBlob,
  };
};
