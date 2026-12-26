import type { Attachment } from "../../shared/types";
import { TM_ATTACHMENT_HASH_PREFIX } from "../../shared/constants/ApplicationConstants.ts";
import { ATTACHMENT_CMD_TYPE, ATTACHMENT_COMMANDS } from "./attachmentsPlugin.ts";
import { formatBytes } from "../../shared/utils/text.ts";

export const formatAttachmentDescription = (attachment: Attachment) => {
  const { id, metadata = {} } = attachment;
  const attributeText = Object.entries({
    id,
    name: metadata.name,
    type: metadata.type,
    source: attachment.source?.kind,
    size: metadata.size ? formatBytes(metadata.size) : undefined,
    totalLines: metadata.totalLines,
    width: metadata.width,
    height: metadata.height,
  })
    .filter(([, attributeValue]) => attributeValue != null)
    .map(
      ([attributeName, attributeValue]) =>
        `${attributeName}="${String(attributeValue).replace(/"/g, "&quot;")}"`,
    )
    .join(" ");
  return `<FILE ${attributeText} />`;
};

export const buildAttachmentsPrompt = ({
  attachments,
  isAttachmentCmdAvailable,
}: {
  attachments: Attachment[];
  isAttachmentCmdAvailable: boolean;
}) =>
  attachments?.length
    ? [
        "<CHAT_ATTACHMENTS>",
        "Files in this conversation: uploaded by the user, or produced by a plugin or by you (see the source attribute). Refer to a file by its id.",
        ...(isAttachmentCmdAvailable
          ? [
              `To read an existing file, use "${ATTACHMENT_CMD_TYPE}" with its id. Search with "${ATTACHMENT_COMMANDS.GREP}", then read relevant ranges with "${ATTACHMENT_COMMANDS.READ_LINES}". "${ATTACHMENT_COMMANDS.READ}" returns a preview; "${ATTACHMENT_COMMANDS.GET_URL}" returns a download URL.`,
            ]
          : []),
        `To mention an attachment inline in your reply, write a markdown link with its id: [file name](${TM_ATTACHMENT_HASH_PREFIX}<id>). This renders a compact clickable badge that opens the attachment viewer.`,
        "When showing images or videos to the user, prefer a fenced attachment block. This displays images directly and videos with playback controls. Use the language attachment and only the attachment URL inside, with one block per file:",
        "```attachment",
        `${TM_ATTACHMENT_HASH_PREFIX}<id>`,
        "```",
        "Replace <id> with the file's id. Use inline links when only mentioning a file rather than displaying it.",
        ...attachments.map(formatAttachmentDescription),
        "</CHAT_ATTACHMENTS>",
      ].join("\n")
    : "";
