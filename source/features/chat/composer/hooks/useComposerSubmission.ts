import type { Composer, ComposerGuards, ComposerPage, ComposerSettings } from "../composerTypes.ts";
import { saveEditedMessage as applyMessageEdit } from "../actions/saveEditedMessage.ts";
import { useMessageSubmission } from "./useMessageSubmission.ts";
import type { useChatGeneration } from "./useChatGeneration.ts";
import type { useMessageTextGetters } from "./useMessageTextGetters.ts";
import type { useModelSelection } from "./useModelSelection.ts";

/** Sends the draft, or saves it over the message being edited. */
export function useComposerSubmission({
  composer,
  page,
  settings,
  guards,
  generation,
  modelSelection,
  textGetters,
  loading,
  regenerateFromMessage,
  showRecentMessages,
}: {
  composer: Composer;
  page: ComposerPage;
  settings: ComposerSettings;
  guards: ComposerGuards;
  generation: ReturnType<typeof useChatGeneration>;
  modelSelection: ReturnType<typeof useModelSelection>;
  textGetters: ReturnType<typeof useMessageTextGetters>;
  loading: boolean;
  regenerateFromMessage: (args: { index: number; updatedContent: any }) => void;
  showRecentMessages: () => void;
}) {
  const { chatController } = page;
  const { messages, persistMessages } = composer;
  const { isSendWaitingRef, setDraftAttachments, setEditingIndex } = composer.composerState;
  const { clearDraft, handleMessageContentUpdate } = composer.draftActions;

  const saveEditedMessage = (...args: any[]) =>
    applyMessageEdit(
      {
        persistMessages,
        regenerateFromMessage,
        chatController,
        handleMessageContentUpdate,
        messages,
        setEditingIndex,
        setDraftAttachments,
      },
      ...(args as [any]),
    );
  const { appendReplyAndSubmit, handleSubmitMessage, getChatTitle } = useMessageSubmission({
    ...composer.composerState,
    ...composer.composerInput,
    ...composer.chatModel,
    ...guards,
    persistMessages,
    scrollChatTo: composer.scrollChatTo,
    scrollChatThrottled: composer.scrollChatThrottled,
    showRecentMessages,
    getWelcomeMessages: textGetters.getWelcomeMessages,
    findCharacterByTitle: textGetters.findCharacterByTitle,
    createResponseGenerator: generation.createResponseGenerator,
    saveEditedMessage,
    clearDraft,
    character: composer.character,
    chatController,
    chatID: page.chatID,
    chatTitle: composer.chatTitle,
    content: composer.content,
    enableBackgroundMode: composer.enableBackgroundMode,
    isMessageSplitEnabled: composer.isMessageSplitEnabled,
    handleMessageContentUpdate,
    isTemporaryChat: composer.isTemporaryChat,
    loading,
    isDraftEditorOpen: composer.sidePanel.isDraftEditorOpen,
    messages,
    onNewChatPersisted: page.onNewChatPersisted,
    onTemporaryChatStarted: page.onTemporaryChatStarted,
    persisted: composer.persisted,
    chatUploadsRef: composer.chatUploadsRef,
    setPersisted: composer.setPersisted,
    setShowFirstMsgTooltip: page.setShowFirstMsgTooltip,
    setDraftKey: composer.setDraftKey,
    isStreaming: composer.isStreaming,
    titleGenerationSettings: composer.titleGenerationSettings,
    activeModelParameters: settings.activeModelParameters,
    titleModel: modelSelection.titleModel,
    clientSideModel: modelSelection.clientSideModel,
  });
  const cancelEditing = () => {
    if (isSendWaitingRef.current) return;
    handleMessageContentUpdate("");
    setDraftAttachments([]);
    setEditingIndex(-1);
  };

  return {
    appendReplyAndSubmit,
    cancelEditing,
    createChatTitle: getChatTitle,
    saveEditedMessage,
    submitMessage: handleSubmitMessage,
  };
}
