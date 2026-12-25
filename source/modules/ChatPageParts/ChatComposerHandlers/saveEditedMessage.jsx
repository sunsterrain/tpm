import { replaceFirstTextPart } from "../../ChatPage.jsx";
import {
  ATTACHMENT_REF_TYPE,
  toAttachmentReference,
} from "../../chat/AttachmentReferenceResolver.jsx";
import { createMessageBlock, BLOCK_SOURCE } from "../../ChatStorage.jsx";
export async function saveEditedMessage(
  {
    persistMessages,
    handleRegenerateFromMessage,
    chatController,
    handleMessageContentUpdate,
    messages,
    setEdittingIndex,
    setDraftAttachments,
  },
  {
    edittingIndex: edittingIndex2,
    content,
    attachmentFiles = [],
    regenerate = false,
  },
) {
  let replaceFirstTextPartResult;
  const items = [...messages];
  const item = items[edittingIndex2];
  if (item.role === "assistant" && Array.isArray(item.content))
    replaceFirstTextPartResult = replaceFirstTextPart(item.content, content);
  else {
    const newAttachments = [];
    const mapped = attachmentFiles.map((attachmentFile) => {
      const found = item.content?.find?.(
        (part) =>
          part === attachmentFile ||
          (attachmentFile.id && part.id === attachmentFile.id),
      );
      if (found)
        return found.type === ATTACHMENT_REF_TYPE ? found : attachmentFile;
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
    handleRegenerateFromMessage({
      index: edittingIndex2,
      updatedContent: replaceFirstTextPartResult,
    });
  else {
    items[edittingIndex2].content = replaceFirstTextPartResult;
    items[edittingIndex2].updatedAt = new Date();
    persistMessages(items);
  }
  setEdittingIndex(-1);
  handleMessageContentUpdate("");
  setDraftAttachments([]);
}
