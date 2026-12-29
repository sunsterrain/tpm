import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import { ATTACHMENT_FILE_TYPES } from "../../../../shared/constants/ApplicationConstants.ts";
import { dataUrlToFile } from "../../../attachments/AttachmentContentBuilders.ts";
import { metrics } from "@sentry/browser";
import { createMessageBlock } from "../../../../services/storage/ChatStorage.ts";
import { toAttachmentReference } from "../../../attachments/AttachmentReferenceResolver.ts";

export async function saveOutputAttachments(
  generator: ModelResponseGenerator,
  { blocks, source }: { blocks: any; source: { kind: string; [key: string]: any } },
) {
  if (!Array.isArray(blocks))
    return {
      blocks,
      records: [],
    };
  const pendingRecords = [];
  const remainingBlocks = [];
  for (const block of blocks) {
    if (!ATTACHMENT_FILE_TYPES.includes(block?.type)) {
      remainingBlocks.push(block);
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
    pendingRecords.push(messageBlock);
    remainingBlocks.push(toAttachmentReference(messageBlock));
  }
  if (!pendingRecords.length)
    return {
      blocks: remainingBlocks,
      records: pendingRecords,
    };
  const records = (await generator.saveChatAttachments?.(pendingRecords)) || pendingRecords;
  for (const item of records) generator._savedAttachments[item.id] = item;
  return {
    blocks: remainingBlocks,
    records,
  };
}
