import {
  parseSkillFrontmatter,
  validateSkillFrontmatter,
  isInvalidSkillPathSegment,
  isValidSkillResourcePath,
  MAX_SKILL_RESOURCE_FILES,
  MAX_SKILL_RESOURCE_BYTES,
  MAX_SKILL_BUNDLE_BYTES,
} from "./skillBundles.ts";
import { loadJSZip, getMimeTypeForPath } from "../../shared/utils/files.ts";
import { buildSkillCatalogueEntry } from "./skills.ts";

export const readSkillFolder = async ({
  inputZip,
  allPaths,
  skillPrefix,
  folderName,
}: {
  inputZip: any;
  allPaths: any[];
  skillPrefix: string;
  folderName: string;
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
  const frontmatterCheck = validateSkillFrontmatter(frontmatter, {
    dirName: folderName,
  });
  if (!frontmatterCheck.ok)
    throw Error(`SKILL.md is invalid: ${frontmatterCheck.errors.join(" ")}`);
  const skillLabel = folderName ? `Skill "${folderName}"` : "The .zip";
  const resourcesZip = new (await loadJSZip())();
  const resourcesIndex = [];
  let totalBytes = 0;
  for (const allPath of allPaths) {
    if (!allPath.startsWith(skillPrefix)) continue;
    const relativePath = allPath.slice(skillPrefix.length);
    if (
      !relativePath ||
      relativePath === "SKILL.md" ||
      relativePath.split("/").some((slicedPart: string) => isInvalidSkillPathSegment(slicedPart)) ||
      !isValidSkillResourcePath(relativePath)
    )
      continue;
    if (resourcesIndex.length >= MAX_SKILL_RESOURCE_FILES)
      throw Error(
        `${skillLabel} has more than ${MAX_SKILL_RESOURCE_FILES} resource files. Trim the bundle and try again.`,
      );
    const resourceBytes = await inputZip.file(allPath).async("uint8array");
    if (resourceBytes.byteLength > MAX_SKILL_RESOURCE_BYTES)
      throw Error(
        `Resource "${relativePath}" is ${resourceBytes.byteLength} bytes — the per-file limit is ${MAX_SKILL_RESOURCE_BYTES}.`,
      );
    totalBytes += resourceBytes.byteLength;
    if (totalBytes > MAX_SKILL_BUNDLE_BYTES)
      throw Error(
        `${skillLabel} exceeds the ${MAX_SKILL_BUNDLE_BYTES}-byte total resource limit. Trim the bundle and try again.`,
      );
    resourcesZip.file(relativePath, resourceBytes);
    resourcesIndex.push({
      path: relativePath,
      mimeType: getMimeTypeForPath(relativePath),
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
