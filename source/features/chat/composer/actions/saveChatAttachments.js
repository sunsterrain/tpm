import { dataUrlToFile } from "../../../attachments/AttachmentContentBuilders.js";
import { saveBlob } from "../../../../services/storage/ChatStorage.jsx";

export async function saveChatAttachments({ chatController }, items) {
  const filesToUpload = [];
  const mapped = items.map((item) => {
    if (!item.metadata?.base64) return item;
    const { base64, ...rest } = item.metadata;
    const dataUrlToFileResult = dataUrlToFile(base64, rest.name);
    filesToUpload.push({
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
    await Promise.all(filesToUpload.map((item) => saveBlob(item)));
  } catch (error) {
    for (const { id: attachmentID } of filesToUpload)
      await chatController.deleteAttachment({
        attachmentID,
        localBlobID: attachmentID,
      });
    throw error;
  }
  return mapped;
}
