import {
  parseSkillFrontmatter,
  validateSkillFrontmatter,
  isInvalidSkillPathSegment,
  isValidSkillResourcePath,
  MAX_SKILL_RESOURCE_FILES,
  MAX_SKILL_RESOURCE_BYTES,
  MAX_SKILL_BUNDLE_BYTES,
} from "./skillBundles.js";
import { loadJSZip, getMimeTypeForPath } from "../../shared/utils/files.js";
import { buildSkillCatalogueEntry } from "./skills.js";

export const handleInputZipAllPaths = async ({
  inputZip,
  allPaths,
  skillPrefix,
  folderName,
}) => {
  const skillFile = inputZip.file(`${skillPrefix}SKILL.md`);
  if (!skillFile)
    throw Error(
      skillPrefix
        ? `Missing SKILL.md at "${skillPrefix}".`
        : "No SKILL.md found at the root of the zip. Make sure the archive contains a SKILL.md file.",
    );
  const skillMarkdown = await skillFile.async("string");
  const { frontmatter, body } = parseSkillFrontmatter(skillMarkdown);
  const validateSkillFrontmatterResult = validateSkillFrontmatter(frontmatter, {
    dirName: folderName,
  });
  if (!validateSkillFrontmatterResult.ok)
    throw Error(
      `SKILL.md is invalid: ${validateSkillFrontmatterResult.errors.join(" ")}`,
    );
  const text = folderName ? `Skill "${folderName}"` : "The .zip";
  const resourcesZip = new (await loadJSZip())();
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
    const resourceBytes = await inputZip.file(allPath).async("uint8array");
    if (resourceBytes.byteLength > MAX_SKILL_RESOURCE_BYTES)
      throw Error(
        `Resource "${sliced}" is ${resourceBytes.byteLength} bytes — the per-file limit is ${MAX_SKILL_RESOURCE_BYTES}.`,
      );
    if ((number += resourceBytes.byteLength) > MAX_SKILL_BUNDLE_BYTES)
      throw Error(
        `${text} exceeds the ${MAX_SKILL_BUNDLE_BYTES}-byte total resource limit. Trim the bundle and try again.`,
      );
    resourcesZip.file(sliced, resourceBytes);
    resourcesIndex.push({
      path: sliced,
      mimeType: getMimeTypeForPath(sliced),
      size: resourceBytes.byteLength,
    });
  }
  const repackagedBlob =
    resourcesIndex.length > 0
      ? await resourcesZip.generateAsync({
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
