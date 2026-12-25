import { submitMessage } from "../actions/submitMessage.js";
import { useCallback, useEffect, useEffectEvent } from "react";
import { persistChatAfterReply } from "../actions/persistChatAfterReply.js";
import { resolveStoredLocale } from "../../../../i18n/LocaleCookie.js";
import SupportedLocaleCatalog from "../../../../i18n/SupportedLocaleCatalog.js";
import { chatTitlePrompt } from "../../generation/prompts.js";

export function useChatComposerAppendReplyAndSubmit({
  automaticTitle,
  persistMessages,
  scrollChatTo,
  scrollChatThrottled,
  focusTextInput,
  showRecentMessages,
  getWelcomeMessages,
  findCharacterByTitle,
  createResponseGenerator,
  getActiveResponseGenerators,
  requestMultiResponses,
  getMainResponse,
  ensureReadyToSend,
  ensureLicensedFeatures,
  splitQueuedContent,
  saveEditedMessage,
  cancelWaitingSend,
  clearDraft,
  character,
  chatController,
  chatID,
  chatTitle,
  content,
  edittingIndex,
  enableBackgroundMode,
  fallbackCharacter,
  fallbackModel,
  isMessageSplitEnabled,
  handleClose,
  handleMessageContentUpdate,
  inert,
  isTemporaryChat,
  loading,
  isDraftEditorOpen,
  isMultiModel,
  isMultiModelResponseShown,
  messages,
  metadata,
  modelInfo,
  onNewChatPersisted,
  onTemporaryChatStarted,
  persisted,
  isSendWaitingRef,
  chatUploadsRef,
  selectedMultimodelIDs,
  setInert,
  setPersisted,
  setShowFirstMsgTooltip,
  setState,
  setDraftAttachments,
  draftAttachments,
  pendingUploads,
  isStreaming: streaming,
  titleGenerationSettings,
  activeModelParameters,
  titleModel,
  clientSideModel,
}) {
  const handleSubmitMessage = () =>
    submitMessage({
      appendReplyAndSubmit,
      findCharacterByTitle,
      ensureReadyToSend,
      ensureLicensedFeatures,
      splitQueuedContent,
      saveEditedMessage,
      character,
      content,
      edittingIndex,
      enableBackgroundMode,
      isMessageSplitEnabled,
      handleClose,
      handleMessageContentUpdate,
      loading,
      isDraftEditorOpen,
      isSendWaitingRef,
      chatUploadsRef,
      setInert,
      setShowFirstMsgTooltip,
      setDraftAttachments,
      draftAttachments,
      pendingUploads,
      clientSideModel,
    });
  const submitWhenReady = useEffectEvent(() => {
    if (
      isSendWaitingRef.current &&
      !chatUploadsRef.current.pendingAttachmentSet.size
    ) {
      cancelWaitingSend();
      handleSubmitMessage();
    }
  });
  useEffect(() => {
    if (inert && pendingUploads.size === 0) {
      submitWhenReady();
    }
  }, [inert, pendingUploads.size]);
  const appendReplyAndSubmit = (...args) =>
    persistChatAfterReply(
      {
        automaticTitle,
        persistMessages,
        scrollChatTo,
        scrollChatThrottled,
        focusTextInput,
        showRecentMessages,
        getWelcomeMessages,
        getActiveResponseGenerators,
        requestMultiResponses,
        getMainResponse,
        getChatTitle,
        clearDraft,
        chatController,
        chatID,
        chatTitle,
        fallbackCharacter,
        fallbackModel,
        isTemporaryChat,
        isMultiModel,
        isMultiModelResponseShown,
        messages,
        modelInfo,
        onNewChatPersisted,
        onTemporaryChatStarted,
        persisted,
        selectedMultimodelIDs,
        setPersisted,
        setState,
        isStreaming: streaming,
        activeModelParameters,
      },
      ...args,
    );
  const getChatTitle = useCallback(
    async (messages) => {
      const storedLocale = resolveStoredLocale() || "en";
      const found = SupportedLocaleCatalog.find(
        (item) => item.locale === storedLocale,
      );
      const prompt = titleGenerationSettings?.prompt;
      const isMissing = !!prompt && prompt !== chatTitlePrompt;
      const chatTitleGenerationPrompt =
        metadata?.chatTitleGenerationPrompt || (isMissing ? prompt : "");
      const languageHint =
        chatTitleGenerationPrompt || !found ? "" : `Answer in ${found.name}`;
      chatController.updateCreateGenerator(createResponseGenerator);
      return await chatController.generateChatTitle({
        messages,
        modelID: titleModel.id,
        prompt: [
          chatTitleGenerationPrompt || chatTitlePrompt,
          languageHint,
        ].join("\n"),
      });
    },
    [
      chatController,
      titleModel,
      metadata,
      titleGenerationSettings,
      createResponseGenerator,
    ],
  );
  return {
    appendReplyAndSubmit,
    handleSubmitMessage,
    getChatTitle,
  };
}
