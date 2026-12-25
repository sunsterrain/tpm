import { replaceFirstTextPart } from "../../generation/replaceFirstTextPart.js";
import {
  ATTACHMENT_REF_TYPE,
  toAttachmentReference,
} from "../../../attachments/AttachmentReferenceResolver.js";
import { BLOCK_SOURCE } from "../../../../services/storage/chatStorageHelpers.js";
import { createMessageBlock } from "../../../../services/storage/ChatStorage.js";

export async function saveEditedMessage(
  {
    persistMessages,
    regenerateFromMessage,
    chatController,
    handleMessageContentUpdate,
    messages,
    setEditingIndex,
    setDraftAttachments,
  },
  { editingIndex, content, attachmentFiles = [], regenerate = false },
) {
  let replaceFirstTextPartResult;
  const messagesCopy = [...messages];
  const item = messagesCopy[editingIndex];
  if (item.role === "assistant" && Array.isArray(item.content))
    replaceFirstTextPartResult = replaceFirstTextPart(item.content, content);
  else {
    const newAttachments = [];
    const mapped = attachmentFiles.map((attachmentFile) => {
      const found = item.content?.find?.(
        (part) => part === attachmentFile || (attachmentFile.id && part.id === attachmentFile.id),
      );
      if (found) return found.type === ATTACHMENT_REF_TYPE ? found : attachmentFile;
      const messageBlock = createMessageBlock({
        block: attachmentFile,
        source: {
          kind: BLOCK_SOURCE.USER_UPLOAD,
        },
      });
      newAttachments.push(messageBlock);
      return toAttachmentReference(messageBlock);
    });
    await chatController.saveAttachments(newAttachments);
    replaceFirstTextPartResult = mapped.length
      ? [
          {
            type: "text",
            text: content,
          },
          ...mapped,
        ]
      : content;
  }
  if (regenerate && item.role === "user")
    regenerateFromMessage({
      index: editingIndex,
      updatedContent: replaceFirstTextPartResult,
    });
  else {
    messagesCopy[editingIndex].content = replaceFirstTextPartResult;
    messagesCopy[editingIndex].updatedAt = new Date();
    persistMessages(messagesCopy);
  }
  setEditingIndex(-1);
  handleMessageContentUpdate("");
  setDraftAttachments([]);
}
