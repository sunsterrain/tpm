import type { ChatController } from "../../generation/ChatController.ts";
import type { Dispatch } from "react";
import type { ContentPart, Message } from "../../../../shared/types";
import { replaceFirstTextPart } from "../../generation/replaceFirstTextPart.ts";
import {
  ATTACHMENT_REF_TYPE,
  toAttachmentReference,
} from "../../../attachments/AttachmentReferenceResolver.ts";
import { BLOCK_SOURCE } from "../../../../services/storage/chatStorageHelpers.ts";
import { createMessageBlock } from "../../../../services/storage/ChatStorage.ts";

export async function saveEditedMessage(
  {
    persistMessages,
    regenerateFromMessage,
    chatController,
    handleMessageContentUpdate,
    messages,
    setEditingIndex,
    setDraftAttachments,
  }: {
    persistMessages: (nextMessages: Message[]) => void;
    regenerateFromMessage: (value: { index: number; updatedContent: any }) => void;
    chatController: ChatController;
    handleMessageContentUpdate: (
      content: string | ((previousContent: any) => any) | null | undefined,
    ) => void;
    messages: Message[];
    setEditingIndex: (value: number) => void;
    setDraftAttachments: Dispatch<any>;
  },
  {
    editingIndex,
    content,
    attachmentFiles = [],
    regenerate = false,
  }: { editingIndex: number; content: any; attachmentFiles?: any[]; regenerate?: boolean },
) {
  let updatedContent;
  const messagesCopy: any[] = [...messages];
  const item = messagesCopy[editingIndex];
  if (item.role === "assistant" && Array.isArray(item.content))
    updatedContent = replaceFirstTextPart(item.content, content);
  else {
    const newAttachments: any[] = [];
    const attachmentParts = attachmentFiles.map((attachmentFile) => {
      const existingPart = item.content?.find?.(
        (part: ContentPart) =>
          part === attachmentFile || (attachmentFile.id && part.id === attachmentFile.id),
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
