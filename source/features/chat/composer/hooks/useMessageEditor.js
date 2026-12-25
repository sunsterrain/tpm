import { useCallback } from "react";
import * as Lodash from "lodash";
import { handleContentAttachments } from "../../../attachments/AttachmentReferenceResolver.js";

export function useMessageEditor({
  attachmentRegistry,
  persistMessages,
  focusTextInput,
  isSendWaitingRef,
  textInputRef,
  setContent,
  setEditingIndex,
  setDraftAttachments,
}) {
  const setMessageThreadIndex = useCallback(
    ({ message, threadIndex }) => {
      persistMessages((items) => {
        const index = items.findIndex((item) => item.uuid === message.uuid);
        const editedMessage = items[index];
        if (!editedMessage?.threads?.length) return items;
        const thread = editedMessage.threads[threadIndex];
        if (!thread) return items;
        const laterMessages = items.slice(index + 1);
        const earlierMessages = items.slice(0, index);
        const userMessageOutputSettings =
          "userMessageOutputSettings" in thread
            ? thread.userMessageOutputSettings
            : editedMessage.outputSettings;
        return [
          ...earlierMessages,
          {
            ...Lodash.default.omit(editedMessage, "outputSettings"),
            ...(userMessageOutputSettings
              ? {
                  outputSettings: userMessageOutputSettings,
                }
              : {}),
            updatedAt: new Date(),
            createdAt: thread.createdAt,
            content: thread.userMessageContent || editedMessage.content,
            threads: [
              ...editedMessage.threads.filter((thread, index) => index !== threadIndex),
              {
                messages: laterMessages,
                createdAt: editedMessage.createdAt,
                userMessageContent: editedMessage.content,
                userMessageOutputSettings: editedMessage.outputSettings ?? null,
              },
            ].sort((left, right) => new Date(left.createdAt) - new Date(right.createdAt)),
          },
          ...thread.messages,
        ];
      });
    },
    [persistMessages],
  );
  const startEditingMessage = useCallback(
    (editingIndex) => {
      if (!isSendWaitingRef.current) {
        persistMessages((items) => {
          const value6Entry = items[editingIndex];
          if (value6Entry) {
            setTimeout(() => {
              if (!isSendWaitingRef.current) {
                setEditingIndex(editingIndex);
                setDraftAttachments([]);
                if (value6Entry.role === "system" && value6Entry.originalContent)
                  setContent(value6Entry.originalContent);
                else if (typeof value6Entry.content == "string") setContent(value6Entry.content);
                else {
                  setContent(
                    value6Entry.content?.find?.((item) => item.type === "text")?.text || "",
                  );
                  if (value6Entry.role !== "assistant") {
                    setDraftAttachments(
                      handleContentAttachments({
                        content: value6Entry.content,
                        attachments: attachmentRegistry,
                      })?.filter?.((item) => item.type !== "text") || [],
                    );
                  }
                }
                focusTextInput(true);
                textInputRef.current?.setSelectionRange(
                  textInputRef.current?.value?.length || 0,
                  textInputRef.current?.value?.length || 0,
                );
              }
            }, 200);
          }
          return items;
        });
      }
    },
    [attachmentRegistry, focusTextInput, persistMessages],
  );
  return {
    startEditingMessage,
    setMessageThreadIndex,
  };
}
