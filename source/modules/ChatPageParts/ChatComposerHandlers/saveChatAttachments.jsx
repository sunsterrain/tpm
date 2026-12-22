import { dataUrlToFile } from "../../attachments/AttachmentContentBuilders.jsx";
import { saveBlob as ChatStorage_y } from "../../ChatStorage.jsx";
export async function saveChatAttachments({ chatController }, items) {
  const items2 = [];
  const mapped = items.map((item) => {
    if (!item.metadata?.base64) return item;
    const { base64, ...rest } = item.metadata;
    const dataUrlToFileResult = dataUrlToFile(base64, rest.name);
    items2.push({
      id: item.id,
      blob: dataUrlToFileResult,
    });
    return {
      ...item,
      metadata: {
        ...rest,
        localBlobID: item.id,
        size: rest.size || dataUrlToFileResult.size,
      },
    };
  });
  await chatController.saveAttachments(mapped);
  try {
    await Promise.all(items2.map((item) => ChatStorage_y(item)));
  } catch (error) {
    for (const { id: attachmentID } of items2)
      await chatController.deleteAttachment({
        attachmentID,
        localBlobID: attachmentID,
      });
    throw error;
  }
  return mapped;
}
