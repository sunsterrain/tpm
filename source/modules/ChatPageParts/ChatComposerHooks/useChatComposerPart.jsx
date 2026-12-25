import { useCallback } from "react";
import * as Lodash from "lodash";
import { handleContentAttachments } from "../../chat/AttachmentReferenceResolver.jsx";
import "../../data/ExampleChatData.jsx";
import "../../ChatUtilities.jsx";
export function useChatComposerPart({
  attachmentRegistry,
  persistMessages,
  focusTextInput,
  isSendWaitingRef,
  textInputRef,
  setContent,
  setEdittingIndex,
  setDraftAttachments,
}) {
  const chatComposerPartValue = useCallback(
    ({ message, threadIndex }) => {
      persistMessages((items) => {
        const index = items.findIndex((item) => item.uuid === message.uuid);
        const message2 = items[index];
        if (!message2?.threads?.length) return items;
        const thread = message2.threads[threadIndex];
        if (!thread) return items;
        const sliced = items.slice(index + 1);
        const sliced2 = items.slice(0, index);
        const userMessageOutputSettings =
          "userMessageOutputSettings" in thread
            ? thread.userMessageOutputSettings
            : message2.outputSettings;
        return [
          ...sliced2,
          {
            ...Lodash.default.omit(message2, "outputSettings"),
            ...(userMessageOutputSettings
              ? {
                  outputSettings: userMessageOutputSettings,
                }
              : {}),
            updatedAt: new Date(),
            createdAt: thread.createdAt,
            content: thread.userMessageContent || message2.content,
            threads: [
              ...message2.threads.filter(
                (thread, index) => index !== threadIndex,
              ),
              {
                messages: sliced,
                createdAt: message2.createdAt,
                userMessageContent: message2.content,
                userMessageOutputSettings: message2.outputSettings ?? null,
              },
            ].sort(
              (left, right) =>
                new Date(left.createdAt) - new Date(right.createdAt),
            ),
          },
          ...thread.messages,
        ];
      });
    },
    [persistMessages],
  );
  const startEditingMessage = useCallback(
    (edittingIndex2) => {
      if (!isSendWaitingRef.current) {
        persistMessages((items) => {
          const value6Entry = items[edittingIndex2];
          if (value6Entry) {
            setTimeout(() => {
              if (!isSendWaitingRef.current) {
                setEdittingIndex(edittingIndex2);
                setDraftAttachments([]);
                if (
                  value6Entry.role === "system" &&
                  value6Entry.originalContent
                )
                  setContent(value6Entry.originalContent);
                else if (typeof value6Entry.content == "string")
                  setContent(value6Entry.content);
                else {
                  setContent(
                    value6Entry.content?.find?.((item) => item.type === "text")
                      ?.text || "",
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
    chatComposerPartValue,
  };
}
