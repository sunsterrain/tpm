import { dataUrlToFile } from "../../attachments/AttachmentContentBuilders.jsx";
import { saveBlob as ChatStorage_y } from "../../ChatStorage.jsx";
export async function chatComposerCallback2({ chatController }, items) {
  let items2 = [],
    mapped = items.map((item) => {
      if (!item.metadata?.base64) return item;
      let { base64, ...value6 } = item.metadata,
        dataUrlToFileResult = dataUrlToFile(base64, value6.name);
      items2.push({
        id: item.id,
        blob: dataUrlToFileResult,
      });
      return {
        ...item,
        metadata: {
          ...value6,
          localBlobID: item.id,
          size: value6.size || dataUrlToFileResult.size,
        },
      };
    });
  await chatController.saveAttachments(mapped);
  try {
    await Promise.all(items2.map((item) => ChatStorage_y(item)));
  } catch (error) {
    for (let { id: id2 } of items2)
      await chatController.deleteAttachment({
        attachmentID: id2,
        localBlobID: id2,
      });
    throw error;
  }
  return mapped;
}
