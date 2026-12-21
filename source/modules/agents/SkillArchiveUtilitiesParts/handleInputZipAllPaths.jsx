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
  let value = inputZip.file(`${skillPrefix}SKILL.md`);
  if (!value)
    throw Error(
      skillPrefix
        ? `Missing SKILL.md at "${skillPrefix}".`
        : "No SKILL.md found at the root of the zip. Make sure the archive contains a SKILL.md file.",
    );
  let value2 = await value.async("string"),
    { frontmatter, body } = parseSkillFrontmatter(value2),
    validateSkillFrontmatterResult = validateSkillFrontmatter(frontmatter, {
      dirName: folderName,
    });
  if (!validateSkillFrontmatterResult.ok)
    throw Error(
      `SKILL.md is invalid: ${validateSkillFrontmatterResult.errors.join(" ")}`,
    );
  let text = folderName ? `Skill "${folderName}"` : "The .zip",
    value3 = new (await loadJSZip())(),
    items = [],
    number = 0;
  for (let allPath of allPaths) {
    if (!allPath.startsWith(skillPrefix)) continue;
    let sliced = allPath.slice(skillPrefix.length);
    if (
      !sliced ||
      "SKILL.md" === sliced ||
      sliced.split("/").some((item) => isInvalidSkillPathSegment(item)) ||
      !isValidSkillResourcePath(sliced)
    )
      continue;
    if (items.length >= MAX_SKILL_RESOURCE_FILES)
      throw Error(
        `${text} has more than ${MAX_SKILL_RESOURCE_FILES} resource files. Trim the bundle and try again.`,
      );
    let value4 = await inputZip.file(allPath).async("uint8array");
    if (value4.byteLength > MAX_SKILL_RESOURCE_BYTES)
      throw Error(
        `Resource "${sliced}" is ${value4.byteLength} bytes — the per-file limit is ${MAX_SKILL_RESOURCE_BYTES}.`,
      );
    if ((number += value4.byteLength) > ChatUtilities)
      throw Error(
        `${text} exceeds the ${ChatUtilities}-byte total resource limit. Trim the bundle and try again.`,
      );
    value3.file(sliced, value4);
    items.push({
      path: sliced,
      mimeType: getMimeTypeForPath(sliced),
      size: value4.byteLength,
    });
  }
  let value5 =
    items.length > 0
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
      resourcesIndex: items,
    }),
    repackagedBlob: value5,
  };
};
