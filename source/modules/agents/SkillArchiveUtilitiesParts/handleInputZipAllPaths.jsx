import { ChatUtilitiesSection1, ChatUtilitiesSection2 } from "../SkillArchiveUtilities.jsx";
export const handleInputZipAllPaths = async ({
  inputZip,
  allPaths,
  skillPrefix,
  folderName
}) => {
  let l = inputZip.file(`${skillPrefix}SKILL.md`);
  if (!l) throw Error(skillPrefix ? `Missing SKILL.md at "${skillPrefix}".` : "No SKILL.md found at the root of the zip. Make sure the archive contains a SKILL.md file.");
  let o = await l.async("string"),
    {
      frontmatter,
      body
    } = (0, ChatUtilitiesSection1.m)(o),
    a = (0, ChatUtilitiesSection1.c)(frontmatter, {
      dirName: folderName
    });
  if (!a.ok) throw Error(`SKILL.md is invalid: ${a.errors.join(" ")}`);
  let u = folderName ? `Skill "${folderName}"` : "The .zip",
    f = new (await (0, ChatUtilitiesSection2.y)())(),
    p = [],
    h = 0;
  for (let n of allPaths) {
    if (!n.startsWith(skillPrefix)) continue;
    let t = n.slice(skillPrefix.length);
    if (!t || "SKILL.md" === t || t.split("/").some(e => (0, ChatUtilitiesSection1.P)(e)) || !(0, ChatUtilitiesSection1.U)(t)) continue;
    if (p.length >= ChatUtilitiesSection1.i) throw Error(`${u} has more than ${ChatUtilitiesSection1.i} resource files. Trim the bundle and try again.`);
    let l = await inputZip.file(n).async("uint8array");
    if (l.byteLength > ChatUtilitiesSection1.I) throw Error(`Resource "${t}" is ${l.byteLength} bytes — the per-file limit is ${ChatUtilitiesSection1.I}.`);
    if ((h += l.byteLength) > ChatUtilitiesSection1.f) throw Error(`${u} exceeds the ${ChatUtilitiesSection1.f}-byte total resource limit. Trim the bundle and try again.`);
    f.file(t, l), p.push({
      path: t,
      mimeType: (0, ChatUtilitiesSection1.K)(t),
      size: l.byteLength
    });
  }
  let m = p.length > 0 ? await f.generateAsync({
    type: "blob",
    mimeType: "application/zip",
    compression: "DEFLATE",
    compressionOptions: {
      level: 6
    }
  }) : null;
  return {
    catalogueEntry: (0, ChatUtilitiesSection1.$)({
      frontmatter,
      body,
      resourcesIndex: p
    }),
    repackagedBlob: m
  };
};
