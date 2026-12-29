import {
  getAttachmentFormatFromMime,
  ATTACHMENT_FORMAT,
} from "../../attachments/attachmentFormats.ts";
import { sha256Hex } from "../../../shared/utils/encryption.ts";
import { buildImageAttachment } from "../../attachments/buildImageAttachment.ts";
import { buildFileAttachment } from "../../attachments/buildFileAttachment.ts";

export const buildSkillResourceContent = ({
  skillUUID,
  skillName,
  resourcePath,
  extracted,
}: {
  skillUUID: string;
  skillName: string;
  resourcePath: any;
  extracted: any;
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
  const base64 = `data:${mimeType};base64,${base64Content}`;
  const size = Math.floor((3 * base64Content.length) / 4);
  const contentHash = sha256Hex([resourcePath, mimeType, base64Content].join("\n"));
  const resourceFile = {
    id: `skill-${skillUUID}-${contentHash}`,
    name: last,
    type: mimeType,
    size,
    base64,
  };
  return [
    {
      type: "text",
      text: `<skill_resource skill="${skillName}" path="${resourcePath}" mime="${mimeType}" size="${size}">`,
    },
    attachmentFormatFromMime === ATTACHMENT_FORMAT.IMAGE
      ? buildImageAttachment(resourceFile)
      : buildFileAttachment({
          ...resourceFile,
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
