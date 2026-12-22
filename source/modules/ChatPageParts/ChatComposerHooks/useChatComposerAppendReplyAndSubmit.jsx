import { submitMessage } from "../ChatComposerHandlers/submitMessage.jsx";
import { useCallback, useEffect, useEffectEvent } from "react";
import { persistChatAfterReply } from "../ChatComposerHandlers/persistChatAfterReply.jsx";
import { resolveStoredLocale } from "../../LocaleCookie.jsx";
import SupportedLocaleCatalog from "../../data/SupportedLocaleCatalog.jsx";
import { chatTitlePrompt } from "../../ChatUtilities.jsx";
import "../ChatComposerHandlers/getPromptSearchRange.jsx";
import "../ChatComposerHandlers/regenerateFromMessage.jsx";
export function useChatComposerAppendReplyAndSubmit({
  automaticTitle,
  persistMessages,
  scrollChatTo,
  scrollChatThrottled,
  focusTextInput,
  callback19,
  getWelcomeMessages,
  findCharacterByTitle,
  callback23,
  callback30,
  callback31,
  callback32,
  callback33,
  callback35,
  callback36,
  callback37,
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
  flag11,
  handleClose,
  handleMessageContentUpdate,
  inert,
  isTemporaryChat,
  loading,
  matches4: matches,
  isMultiModel: matches7,
  isMultiModelResponseShown: matches8,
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
  setDraftAttachments: setState3,
  draftAttachments,
  pendingUploads,
  isStreaming: streaming,
  titleGenerationSettings,
  activeModelParameters,
  value28,
  value32,
}) {
  const handleSubmitMessage = () =>
    submitMessage({
      appendReplyAndSubmit,
      findCharacterByTitle,
      callback33,
      callback35,
      callback36,
      callback37,
      character,
      content,
      edittingIndex,
      enableBackgroundMode,
      flag11,
      handleClose,
      handleMessageContentUpdate,
      loading,
      matches4: matches,
      isSendWaitingRef,
      chatUploadsRef,
      setInert,
      setShowFirstMsgTooltip,
      setDraftAttachments: setState3,
      draftAttachments,
      pendingUploads,
      value32,
    });
  const callback39 = useEffectEvent(() => {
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
      callback39();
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
        callback19,
        getWelcomeMessages,
        callback30,
        callback31,
        callback32,
        getChatTitle,
        clearDraft,
        chatController,
        chatID,
        chatTitle,
        fallbackCharacter,
        fallbackModel,
        isTemporaryChat,
        isMultiModel: matches7,
        isMultiModelResponseShown: matches8,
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
      const text5 =
        chatTitleGenerationPrompt || !found ? "" : `Answer in ${found.name}`;
      chatController.updateCreateGenerator(callback23);
      return await chatController.generateChatTitle({
        messages,
        modelID: value28.id,
        prompt: [chatTitleGenerationPrompt || chatTitlePrompt, text5].join(
          "\n",
        ),
      });
    },
    [chatController, value28, metadata, titleGenerationSettings, callback23],
  );
  return {
    appendReplyAndSubmit,
    handleSubmitMessage,
    getChatTitle,
  };
}
