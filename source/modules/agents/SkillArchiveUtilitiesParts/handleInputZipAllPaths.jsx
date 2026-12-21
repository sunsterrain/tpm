import "../SkillArchiveUtilities.jsx";
import { y as ChatUtilities_y } from "../../ChatUtilities.jsx";
import { ChatUtilities_m, ChatUtilities_c, ChatUtilities_P, ChatUtilities_U, ChatUtilities_i, ChatUtilities_I, ChatUtilities_f, K as ChatUtilities_K, ChatUtilities_$ } from "../../ChatUtilities.jsx";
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
    } = ChatUtilities_m(o),
    a = ChatUtilities_c(frontmatter, {
      dirName: folderName
    });
  if (!a.ok) throw Error(`SKILL.md is invalid: ${a.errors.join(" ")}`);
  let u = folderName ? `Skill "${folderName}"` : "The .zip",
    f = new (await ChatUtilities_y())(),
    p = [],
    h = 0;
  for (let n of allPaths) {
    if (!n.startsWith(skillPrefix)) continue;
    let t = n.slice(skillPrefix.length);
    if (!t || "SKILL.md" === t || t.split("/").some(e => ChatUtilities_P(e)) || !ChatUtilities_U(t)) continue;
    if (p.length >= ChatUtilities_i) throw Error(`${u} has more than ${ChatUtilities_i} resource files. Trim the bundle and try again.`);
    let l = await inputZip.file(n).async("uint8array");
    if (l.byteLength > ChatUtilities_I) throw Error(`Resource "${t}" is ${l.byteLength} bytes — the per-file limit is ${ChatUtilities_I}.`);
    if ((h += l.byteLength) > ChatUtilities_f) throw Error(`${u} exceeds the ${ChatUtilities_f}-byte total resource limit. Trim the bundle and try again.`);
    f.file(t, l), p.push({
      path: t,
      mimeType: ChatUtilities_K(t),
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
    catalogueEntry: ChatUtilities_$({
      frontmatter,
      body,
      resourcesIndex: p
    }),
    repackagedBlob: m
  };
};
