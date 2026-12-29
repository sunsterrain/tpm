import type { Dispatch } from "react";
import type { Attachment, Message, MessageThread } from "../../../../shared/types";
import { useCallback } from "react";
import * as Lodash from "lodash";
import { resolveContentAttachments } from "../../../attachments/AttachmentReferenceResolver.ts";

export function useMessageEditor({
  attachmentRegistry,
  persistMessages,
  focusTextInput,
  isSendWaitingRef,
  textInputRef,
  setContent,
  setEditingIndex,
  setDraftAttachments,
}: {
  attachmentRegistry: Record<string, Attachment>;
  persistMessages: (nextMessages: (items: any[]) => any[]) => void;
  focusTextInput: (forceFocus?: boolean | undefined) => void;
  isSendWaitingRef: { current: any };
  textInputRef: { current: any };
  setContent: Dispatch<any>;
  setEditingIndex: (value: number) => void;
  setDraftAttachments: Dispatch<any>;
}) {
  const setMessageThreadIndex = useCallback(
    ({ message, threadIndex }: { message: Message; threadIndex: number }) => {
      persistMessages((items: any[]) => {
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
              ...editedMessage.threads.filter(
                (thread: MessageThread, index: number) => index !== threadIndex,
              ),
              {
                messages: laterMessages,
                createdAt: editedMessage.createdAt,
                userMessageContent: editedMessage.content,
                userMessageOutputSettings: editedMessage.outputSettings ?? null,
              },
            ].sort(
              (left, right) => Number(new Date(left.createdAt)) - Number(new Date(right.createdAt)),
            ),
          },
          ...thread.messages,
        ];
      });
    },
    [persistMessages],
  );
  const startEditingMessage = useCallback(
    (editingIndex: number) => {
      if (!isSendWaitingRef.current) {
        persistMessages((items: any) => {
          const messageToEdit = items[editingIndex];
          if (messageToEdit) {
            setTimeout(() => {
              if (!isSendWaitingRef.current) {
                setEditingIndex(editingIndex);
                setDraftAttachments([]);
                if (messageToEdit.role === "system" && messageToEdit.originalContent)
                  setContent(messageToEdit.originalContent);
                else if (typeof messageToEdit.content == "string")
                  setContent(messageToEdit.content);
                else {
                  setContent(
                    messageToEdit.content?.find?.((item: any) => item.type === "text")?.text || "",
                  );
                  if (messageToEdit.role !== "assistant") {
                    setDraftAttachments(
                      (
                        resolveContentAttachments({
                          content: messageToEdit.content,
                          attachments: attachmentRegistry,
                        }) as any
                      )?.filter?.((item: any) => item.type !== "text") || [],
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
