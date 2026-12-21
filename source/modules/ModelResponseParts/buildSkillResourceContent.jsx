import { ChatUtilitiesSection1Binding, undefinedBinding7, undefinedBinding6 } from "../ModelResponse.jsx";
export const buildSkillResourceContent = ({
  skillUUID,
  skillName,
  resourcePath,
  extracted
}) => {
  let c = extracted?.mimeType || "application/octet-stream",
    d = (0, ChatUtilitiesSection1Binding.Y)(c),
    p = resourcePath.split("/").pop() || resourcePath;
  if (d === ChatUtilitiesSection1Binding.W.TEXT) return [`<skill_resource skill="${skillName}" path="${resourcePath}">`, extracted?.textContent ?? "", "</skill_resource>"].join("\n");
  let m = extracted?.base64Content ?? "",
    h = `data:${c};base64,${m}`,
    g = Math.floor(3 * m.length / 4),
    f = (0, undefinedBinding7.W)([resourcePath, c, m].join("\n")),
    y = {
      id: `skill-${skillUUID}-${f}`,
      name: p,
      type: c,
      size: g,
      base64: h
    };
  return [{
    type: "text",
    text: `<skill_resource skill="${skillName}" path="${resourcePath}" mime="${c}" size="${g}">`
  }, d === ChatUtilitiesSection1Binding.W.IMAGE ? (0, undefinedBinding6.r)(y) : (0, undefinedBinding6.o)({
    ...y,
    fileFormat: d === ChatUtilitiesSection1Binding.W.BINARY ? "unknown" : d
  }), {
    type: "text",
    text: "</skill_resource>"
  }];
};
