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
  let items = [],
    items2 = [];
  for (let block of blocks) {
    if (!ATTACHMENT_FILE_TYPES.includes(block?.type)) {
      items2.push(block);
      continue;
    }
    if (block.metadata?.base64)
      try {
        dataUrlToFile(block.metadata.base64);
      } catch (error2) {
        console.error("Discarding invalid inline base64 content block", error2);
        metrics.count("invalid_inline_base64_content_block", 1);
        continue;
      }
    let messageBlock = createMessageBlock({
      block: block,
      source,
    });
    items.push(messageBlock);
    items2.push(toAttachmentReference(messageBlock));
  }
  if (!items.length)
    return {
      blocks: items2,
      records: items,
    };
  let items3 = (await this.saveChatAttachments?.(items)) || items;
  for (let item of items3) this._savedAttachments[item.id] = item;
  return {
    blocks: items2,
    records: items3,
  };
}
