import "../ModelResponse.jsx";
import {
  getAttachmentFormatFromMime,
  ATTACHMENT_FORMAT,
} from "../ChatUtilities.jsx";
import { sha256Hex } from "../ChatUtilitiesParts/helpers/sha256Hex.jsx";
import { buildImageAttachment } from "../attachments/AttachmentContentBuildersParts/buildImageAttachment.jsx";
import { buildFileAttachment } from "../attachments/AttachmentContentBuildersParts/buildFileAttachment.jsx";
export const buildSkillResourceContent = ({
  skillUUID,
  skillName,
  resourcePath,
  extracted,
}) => {
  const mimeType = extracted?.mimeType || "application/octet-stream";
  const attachmentFormatFromMime = getAttachmentFormatFromMime(mimeType);
  const last = resourcePath.split("/").pop() || resourcePath;
  if (attachmentFormatFromMime === ATTACHMENT_FORMAT.TEXT)
    return [
      `<skill_resource skill="${skillName}" path="${resourcePath}">`,
      extracted?.textContent ?? "",
      "</skill_resource>",
    ].join("\n");
  const base64Content = extracted?.base64Content ?? "";
  const text = `data:${mimeType};base64,${base64Content}`;
  const size = Math.floor((3 * base64Content.length) / 4);
  const contentHash = sha256Hex(
    [resourcePath, mimeType, base64Content].join("\n"),
  );
  const options = {
    id: `skill-${skillUUID}-${contentHash}`,
    name: last,
    type: mimeType,
    size,
    base64: text,
  };
  return [
    {
      type: "text",
      text: `<skill_resource skill="${skillName}" path="${resourcePath}" mime="${mimeType}" size="${size}">`,
    },
    attachmentFormatFromMime === ATTACHMENT_FORMAT.IMAGE
      ? buildImageAttachment(options)
      : buildFileAttachment({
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
