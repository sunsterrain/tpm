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
  let l = inputZip.file(`${skillPrefix}SKILL.md`);
  if (!l)
    throw Error(
      skillPrefix
        ? `Missing SKILL.md at "${skillPrefix}".`
        : "No SKILL.md found at the root of the zip. Make sure the archive contains a SKILL.md file.",
    );
  let o = await l.async("string"),
    { frontmatter, body } = parseSkillFrontmatter(o),
    a = validateSkillFrontmatter(frontmatter, {
      dirName: folderName,
    });
  if (!a.ok) throw Error(`SKILL.md is invalid: ${a.errors.join(" ")}`);
  let u = folderName ? `Skill "${folderName}"` : "The .zip",
    f = new (await loadJSZip())(),
    p = [],
    h = 0;
  for (let n of allPaths) {
    if (!n.startsWith(skillPrefix)) continue;
    let t = n.slice(skillPrefix.length);
    if (
      !t ||
      "SKILL.md" === t ||
      t.split("/").some((e) => isInvalidSkillPathSegment(e)) ||
      !isValidSkillResourcePath(t)
    )
      continue;
    if (p.length >= MAX_SKILL_RESOURCE_FILES)
      throw Error(
        `${u} has more than ${MAX_SKILL_RESOURCE_FILES} resource files. Trim the bundle and try again.`,
      );
    let l = await inputZip.file(n).async("uint8array");
    if (l.byteLength > MAX_SKILL_RESOURCE_BYTES)
      throw Error(
        `Resource "${t}" is ${l.byteLength} bytes — the per-file limit is ${MAX_SKILL_RESOURCE_BYTES}.`,
      );
    if ((h += l.byteLength) > ChatUtilities)
      throw Error(
        `${u} exceeds the ${ChatUtilities}-byte total resource limit. Trim the bundle and try again.`,
      );
    f.file(t, l);
    p.push({
      path: t,
      mimeType: getMimeTypeForPath(t),
      size: l.byteLength,
    });
  }
  let m =
    p.length > 0
      ? await f.generateAsync({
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
      resourcesIndex: p,
    }),
    repackagedBlob: m,
  };
};
