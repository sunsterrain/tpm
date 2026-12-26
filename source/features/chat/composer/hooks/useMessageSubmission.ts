import type { Agent, Message, Model, ModelParameters } from "../../../../shared/types";
import { submitMessage } from "../actions/submitMessage.ts";
import { useCallback, useEffect, useEffectEvent } from "react";
import { persistChatAfterReply } from "../actions/persistChatAfterReply.ts";
import { resolveStoredLocale } from "../../../../i18n/LocaleCookie.ts";
import SupportedLocaleCatalog from "../../../../i18n/SupportedLocaleCatalog.ts";
import { chatTitlePrompt } from "../../generation/prompts.ts";

export function useMessageSubmission({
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
  editingIndex,
  enableBackgroundMode,
  fallbackCharacter,
  fallbackModel,
  isMessageSplitEnabled,
  closePanelAndFocus,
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
  setDraftKey,
  setDraftAttachments,
  draftAttachments,
  pendingUploads,
  isStreaming: streaming,
  titleGenerationSettings,
  activeModelParameters,
  titleModel,
  clientSideModel,
}: {
  automaticTitle: any;
  persistMessages: (...args: any[]) => any;
  scrollChatTo: (...args: any[]) => any;
  scrollChatThrottled: (...args: any[]) => any;
  focusTextInput: (...args: any[]) => any;
  showRecentMessages: (...args: any[]) => any;
  getWelcomeMessages: (...args: any[]) => any;
  findCharacterByTitle: (...args: any[]) => any;
  createResponseGenerator: (...args: any[]) => any;
  getActiveResponseGenerators: (...args: any[]) => any;
  requestMultiResponses: (...args: any[]) => any;
  getMainResponse: (...args: any[]) => any;
  ensureReadyToSend: any;
  ensureLicensedFeatures: any;
  splitQueuedContent: any;
  saveEditedMessage: (...args: any[]) => any;
  cancelWaitingSend: any;
  clearDraft: (...args: any[]) => any;
  character: Agent;
  chatController: any;
  chatID: string;
  chatTitle: string;
  content: any;
  editingIndex: number;
  enableBackgroundMode: boolean;
  fallbackCharacter: Agent;
  fallbackModel: string;
  isMessageSplitEnabled: boolean;
  closePanelAndFocus: (...args: any[]) => any;
  handleMessageContentUpdate: (...args: any[]) => any;
  inert: any;
  isTemporaryChat: boolean;
  loading: boolean;
  isDraftEditorOpen: boolean;
  isMultiModel: boolean;
  isMultiModelResponseShown: boolean;
  messages: Message[];
  metadata: Record<string, any>;
  modelInfo: Model;
  onNewChatPersisted: (...args: any[]) => any;
  onTemporaryChatStarted: (...args: any[]) => any;
  persisted: boolean;
  isSendWaitingRef: { current: any };
  chatUploadsRef: { current: any };
  selectedMultimodelIDs: string[];
  setInert: (value: any) => void;
  setPersisted: (value: any) => void;
  setShowFirstMsgTooltip: (value: any) => void;
  setDraftKey: (value: any) => void;
  setDraftAttachments: (value: any) => void;
  draftAttachments: any;
  pendingUploads: any;
  isStreaming: boolean;
  titleGenerationSettings: any;
  activeModelParameters: ModelParameters;
  titleModel: any;
  clientSideModel: any;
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
      editingIndex,
      enableBackgroundMode,
      isMessageSplitEnabled,
      closePanelAndFocus,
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
    if (isSendWaitingRef.current && !chatUploadsRef.current.pendingAttachmentSet.size) {
      cancelWaitingSend();
      handleSubmitMessage();
    }
  });
  useEffect(() => {
    if (inert && pendingUploads.size === 0) {
      submitWhenReady();
    }
  }, [inert, pendingUploads.size]);
  const appendReplyAndSubmit = (...args: any[]) =>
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
        setDraftKey,
        isStreaming: streaming,
        activeModelParameters,
      },
      ...(args as [any]),
    );
  const getChatTitle = useCallback(
    async (messages: Message[]) => {
      const storedLocale = resolveStoredLocale() || "en";
      const chatLanguage = SupportedLocaleCatalog.find((item) => item.locale === storedLocale);
      const prompt = titleGenerationSettings?.prompt;
      const usesCustomTitlePrompt = !!prompt && prompt !== chatTitlePrompt;
      const chatTitleGenerationPrompt =
        metadata?.chatTitleGenerationPrompt || (usesCustomTitlePrompt ? prompt : "");
      const languageHint =
        chatTitleGenerationPrompt || !chatLanguage ? "" : `Answer in ${chatLanguage.name}`;
      chatController.updateCreateGenerator(createResponseGenerator);
      return await chatController.generateChatTitle({
        messages,
        modelID: titleModel.id,
        prompt: [chatTitleGenerationPrompt || chatTitlePrompt, languageHint].join("\n"),
      });
    },
    [chatController, titleModel, metadata, titleGenerationSettings, createResponseGenerator],
  );
  return {
    appendReplyAndSubmit,
    handleSubmitMessage,
    getChatTitle,
  };
}
