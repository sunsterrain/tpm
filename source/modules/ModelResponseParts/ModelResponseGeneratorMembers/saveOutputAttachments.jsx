import { ATTACHMENT_FILE_TYPES } from "../../state/ApplicationConstants.jsx";
import { dataUrlToFile } from "../../attachments/AttachmentContentBuilders.jsx";
import { metrics } from "@sentry/browser";
import { createMessageBlock } from "../../ChatStorage.jsx";
import { toAttachmentReference } from "../../chat/AttachmentReferenceResolver.jsx";
export async function saveOutputAttachments({ blocks, source }) {
  if (!Array.isArray(blocks))
    return {
      blocks,
      records: [],
    };
  const items = [];
  const blocks2 = [];
  for (const block of blocks) {
    if (!ATTACHMENT_FILE_TYPES.includes(block?.type)) {
      blocks2.push(block);
      continue;
    }
    if (block.metadata?.base64) {
      try {
        dataUrlToFile(block.metadata.base64);
      } catch (error) {
        console.error("Discarding invalid inline base64 content block", error);
        metrics.count("invalid_inline_base64_content_block", 1);
        continue;
      }
    }
    const messageBlock = createMessageBlock({
      block,
      source,
    });
    items.push(messageBlock);
    blocks2.push(toAttachmentReference(messageBlock));
  }
  if (!items.length)
    return {
      blocks: blocks2,
      records: items,
    };
  const records = (await this.saveChatAttachments?.(items)) || items;
  for (const item of records) this._savedAttachments[item.id] = item;
  return {
    blocks: blocks2,
    records,
  };
}
