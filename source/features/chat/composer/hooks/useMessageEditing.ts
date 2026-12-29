import type { Composer, ComposerGuards, ComposerPage, ComposerSettings } from "../composerTypes.ts";
import type { Message } from "../../../../shared/types";
import { useCallback } from "react";
import { regenerateFromMessage as regenerateReplies } from "../actions/regenerateFromMessage.ts";
import { useMessageEditor } from "./useMessageEditor.ts";

/** Edits, deletes and regenerates messages that are already in the chat. */
export function useMessageEditing({
  composer,
  page,
  settings,
  guards,
  loading,
}: {
  composer: Composer;
  page: ComposerPage;
  settings: ComposerSettings;
  guards: ComposerGuards;
  loading: boolean;
}) {
  const { chatController } = page;
  const { attachmentRegistry, messages, persistMessages, scrollToFirstResponse, setContent } =
    composer;
  const { focusTextInput, isMultiModel, textInputRef } = composer.composerInput;
  const { isSendWaitingRef, setDraftAttachments, setEditingIndex } = composer.composerState;
  const { activeModelParameters } = settings;
  const { ensureReadyToSend, getMainResponse, requestMultiResponses } = guards;

  const deleteMessage = useCallback(
    (messageUUID: string) => {
      chatController.deleteMessageByUUID(messageUUID);
    },
    [chatController],
  );
  const excludeFromContext = useCallback(
    ({ messageUUID, exclude }: { messageUUID: string; exclude: any }) => {
      chatController.excludeMessagesFromContext({ messageUUIDs: [messageUUID], exclude });
    },
    [chatController],
  );
  const regenerateFromMessage = useCallback(
    (...args: any[]) =>
      regenerateReplies(
        {
          persistMessages,
          requestMultiResponses,
          getMainResponse,
          loading,
          isMultiModel,
          messages,
          activeModelParameters,
        },
        ...(args as [any]),
      ),
    [
      getMainResponse,
      isMultiModel,
      requestMultiResponses,
      messages,
      loading,
      persistMessages,
      activeModelParameters,
    ],
  );
  const regenerateMessage = useCallback(
    (chatMessage: any) => {
      const messageIndex = messages.findIndex(
        (message: Message) => message.uuid === chatMessage.uuid,
      );
      if (messageIndex !== -1) {
        regenerateFromMessage({ index: messageIndex });
      }
    },
    [regenerateFromMessage, messages],
  );
  const regenerateLastMessage = async () => {
    if (ensureReadyToSend() && messages.length !== 0) {
      regenerateFromMessage({ index: messages.length - 1 });
    }
  };
  const { startEditingMessage, setMessageThreadIndex } = useMessageEditor({
    attachmentRegistry,
    persistMessages,
    focusTextInput,
    isSendWaitingRef,
    textInputRef,
    setContent,
    setEditingIndex,
    setDraftAttachments,
  });
  const resetChat = useCallback(() => {
    startEditingMessage(messages.findIndex((message: Message) => message.role === "user"));
    scrollToFirstResponse();
  }, [messages, startEditingMessage, scrollToFirstResponse]);

  return {
    deleteMessage,
    excludeFromContext,
    regenerateFromMessage,
    regenerateLastMessage,
    regenerateMessage,
    resetChat,
    setMessageThreadIndex,
    startEditingMessage,
  };
}
