import {
  ChatUtilitiesApiBinding2,
  AttachmentContentBuildersApiBinding2,
} from "../ModelResponse.jsx";
import {
  getAttachmentFormatFromMime,
  ATTACHMENT_FORMAT,
} from "../ChatUtilities.jsx";
export const buildSkillResourceContent = ({
  skillUUID,
  skillName,
  resourcePath,
  extracted,
}) => {
  let mimeType = extracted?.mimeType || "application/octet-stream",
    attachmentFormatFromMime = getAttachmentFormatFromMime(mimeType),
    last = resourcePath.split("/").pop() || resourcePath;
  if (attachmentFormatFromMime === ATTACHMENT_FORMAT.TEXT)
    return [
      `<skill_resource skill="${skillName}" path="${resourcePath}">`,
      extracted?.textContent ?? "",
      "</skill_resource>",
    ].join("\n");
  let base64Content = extracted?.base64Content ?? "",
    text = `data:${mimeType};base64,${base64Content}`,
    value = Math.floor((3 * base64Content.length) / 4),
    value2 = (0, ChatUtilitiesApiBinding2.W)(
      [resourcePath, mimeType, base64Content].join("\n"),
    ),
    options = {
      id: `skill-${skillUUID}-${value2}`,
      name: last,
      type: mimeType,
      size: value,
      base64: text,
    };
  return [
    {
      type: "text",
      text: `<skill_resource skill="${skillName}" path="${resourcePath}" mime="${mimeType}" size="${value}">`,
    },
    attachmentFormatFromMime === ATTACHMENT_FORMAT.IMAGE
      ? (0, AttachmentContentBuildersApiBinding2.r)(options)
      : (0, AttachmentContentBuildersApiBinding2.o)({
          ...options,
          fileFormat:
            attachmentFormatFromMime === ATTACHMENT_FORMAT.BINARY
              ? "unknown"
              : attachmentFormatFromMime,
        }),
    {
      type: "text",
      text: "</skill_resource>",
    },
  ];
};
