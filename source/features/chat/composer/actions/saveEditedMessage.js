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
  let updatedContent;
  const messagesCopy = [...messages];
  const item = messagesCopy[editingIndex];
  if (item.role === "assistant" && Array.isArray(item.content))
    updatedContent = replaceFirstTextPart(item.content, content);
  else {
    const newAttachments = [];
    const attachmentParts = attachmentFiles.map((attachmentFile) => {
      const existingPart = item.content?.find?.(
        (part) => part === attachmentFile || (attachmentFile.id && part.id === attachmentFile.id),
      );
      if (existingPart)
        return existingPart.type === ATTACHMENT_REF_TYPE ? existingPart : attachmentFile;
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
    updatedContent = attachmentParts.length
      ? [
          {
            type: "text",
            text: content,
          },
          ...attachmentParts,
        ]
      : content;
  }
  if (regenerate && item.role === "user")
    regenerateFromMessage({
      index: editingIndex,
      updatedContent,
    });
  else {
    messagesCopy[editingIndex].content = updatedContent;
    messagesCopy[editingIndex].updatedAt = new Date();
    persistMessages(messagesCopy);
  }
  setEditingIndex(-1);
  handleMessageContentUpdate("");
  setDraftAttachments([]);
}
