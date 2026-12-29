import type { ChatController } from "../../generation/ChatController.ts";
import type { Dispatch, SetStateAction } from "react";
import type { Attachment, Chat } from "../../../../shared/types";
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
  automaticTitle: boolean;
  persistMessages: (nextMessages: Message[]) => void;
  scrollChatTo: (
    scrollTop: number | undefined,
    isSmooth?: boolean,
    force?: boolean | undefined,
  ) => void;
  scrollChatThrottled: () => any;
  focusTextInput: () => any;
  showRecentMessages: () => void;
  getWelcomeMessages: () => any;
  findCharacterByTitle: (title: string) => Agent | undefined;
  createResponseGenerator: (...args: any[]) => any;
  getActiveResponseGenerators: () => any;
  requestMultiResponses: (...args: any[]) => any;
  getMainResponse: (...args: any[]) => any;
  ensureReadyToSend: (value: { allowPendingAttachments: boolean }) => any;
  ensureLicensedFeatures: () => any;
  splitQueuedContent: (content: any) => any;
  saveEditedMessage: () => void;
  cancelWaitingSend: () => void;
  clearDraft: () => void;
  character: Agent;
  chatController: ChatController;
  chatID: string;
  chatTitle: string;
  content: any;
  editingIndex: number;
  enableBackgroundMode: boolean;
  fallbackCharacter: Agent;
  fallbackModel: string;
  isMessageSplitEnabled: boolean;
  closePanelAndFocus: () => void;
  handleMessageContentUpdate: (
    content: string | ((previousContent: any) => any) | null | undefined,
  ) => void;
  inert: boolean;
  isTemporaryChat: boolean;
  loading: boolean;
  isDraftEditorOpen: boolean;
  isMultiModel: boolean;
  isMultiModelResponseShown: boolean;
  messages: Message[];
  metadata?: Record<string, any> | null;
  modelInfo: Model;
  onNewChatPersisted: (chat: Chat) => void;
  onTemporaryChatStarted: (id: string) => void;
  persisted: boolean;
  isSendWaitingRef: { current: any };
  chatUploadsRef: { current: any };
  selectedMultimodelIDs: string[];
  setInert: (value: boolean) => void;
  setPersisted: Dispatch<SetStateAction<boolean>>;
  setShowFirstMsgTooltip: Dispatch<SetStateAction<boolean>>;
  setDraftKey: Dispatch<SetStateAction<string>>;
  setDraftAttachments: (value: string) => void;
  draftAttachments: Attachment[];
  pendingUploads: Set<any>;
  isStreaming: boolean;
  titleGenerationSettings: { prompt: string; model: string };
  activeModelParameters: ModelParameters;
  titleModel: any;
  clientSideModel: boolean;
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
