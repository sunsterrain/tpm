import { useCallback, useMemo } from "react";
import { v4 as uuidv4 } from "uuid";
import { setPrimaryResponse } from "../../conversation/messages.js";
import { generateMainResponse } from "../actions/generateMainResponse.js";
import { i18n as CoreI18n } from "@lingui/core";

/** An empty message that will hold the reply of every chosen model. */
const createMultiResponseMessage = (modelIDs) => ({
  uuid: uuidv4(),
  type: "tm_multi_responses",
  responses: modelIDs.map((modelID) => ({
    id: uuidv4(),
    model: modelID,
    messages: [],
  })),
  createdAt: new Date(),
});

export function useComposerGuards({
  authenticated,
  persistMessages,
  scrollChatTo,
  createResponseGenerator,
  generateMultiResponse,
  subscribeToGenerator,
  chatController,
  chatID,
  chatRuntimeContext,
  checkProviderConfigured,
  currentFolder,
  enableBackgroundMode,
  enableKB,
  enhancedRendering,
  fallbackCharacter,
  i18n,
  inputQueue,
  canUseOwnKeys,
  pluginsInUse,
  modelInfo,
  onUnauthorized,
  queueDelaySeconds,
  selectedMultimodelIDs,
  setIsLicenseRequired,
  setInputQueue,
  setPluginNeedingSignIn,
  setAgentErrorText,
  setAgentErrorType,
  draftAttachments,
  pendingUploads,
  activeThinkingOptions,
  currentUserProfile,
  activeMemorySettings,
  activeModelParameters,
}) {
  const getActiveResponseGenerators = useCallback(
    () =>
      chatController
        .getActiveGenerators()
        ?.filter((activeGenerator) => activeGenerator.getMetadata()?.type === "GEN_MULTI_RESPONSE")
        .reduce((accumulator, activeGenerator) => {
          const responseID = activeGenerator.getMetadata()?.responseID;
          if (responseID) {
            accumulator[responseID] = activeGenerator;
          }
          return accumulator;
        }, {}),
    [chatController],
  );
  const requestMultiResponses = useCallback(
    (historyMessages, { queuedMessages = [] } = {}) => {
      let multiResponseMessage;
      const lastMessage = historyMessages[historyMessages.length - 1];
      if (lastMessage.type === "tm_multi_responses") multiResponseMessage = lastMessage;
      else {
        multiResponseMessage = createMultiResponseMessage(selectedMultimodelIDs);
        persistMessages((messages) => [...messages, multiResponseMessage]);
      }
      const activeResponseGenerators = getActiveResponseGenerators();
      const pendingMessages = [...(inputQueue || []), ...queuedMessages];
      setInputQueue([]);
      chatController.setLoading(true);
      for (const response of multiResponseMessage.responses) {
        if (!activeResponseGenerators[response.id]) {
          generateMultiResponse({
            response,
            messageUUID: multiResponseMessage.uuid,
            historyMessages: setPrimaryResponse({
              historyMessages,
              responseID: response.id,
            }),
            queuedMessages: pendingMessages,
          });
        }
      }
    },
    [
      persistMessages,
      generateMultiResponse,
      chatController,
      getActiveResponseGenerators,
      selectedMultimodelIDs,
      inputQueue,
    ],
  );
  const getMainResponse = useCallback(
    (...args) =>
      generateMainResponse(
        {
          scrollChatTo,
          createResponseGenerator,
          subscribeToGenerator,
          clearErrors,
          chatController,
          chatID,
          currentFolder,
          enableBackgroundMode,
          enableKB,
          enhancedRendering,
          fallbackCharacter,
          i18n,
          inputQueue,
          canUseOwnKeys,
          pluginsInUse,
          modelInfo,
          queueDelaySeconds,
          setPluginNeedingSignIn,
          setAgentErrorText,
          activeThinkingOptions,
          currentUserProfile,
          activeMemorySettings,
          activeModelParameters,
        },
        ...args,
      ),
    [
      subscribeToGenerator,
      canUseOwnKeys,
      fallbackCharacter,
      chatID,
      activeModelParameters,
      createResponseGenerator,
      currentFolder,
      currentUserProfile,
      enableKB,
      pluginsInUse,
      i18n,
      inputQueue,
      scrollChatTo,
      activeThinkingOptions,
      enableBackgroundMode,
      chatController,
      queueDelaySeconds,
      modelInfo?.id,
      activeMemorySettings,
      enhancedRendering,
    ],
  );
  const isProviderConfigured = useMemo(
    () => !modelInfo.providerID || checkProviderConfigured(modelInfo.providerID),
    [modelInfo?.providerID, checkProviderConfigured],
  );
  const ensureReadyToSend = ({ allowPendingAttachments = false } = {}) => {
    if (!pendingUploads.size || allowPendingAttachments) {
      if (!authenticated && onUnauthorized) {
        onUnauthorized();
        return;
      }
      if (!!isProviderConfigured) return true;
      if (!authenticated && onUnauthorized) {
        onUnauthorized();
      } else {
        window.document.getElementById("enter-api-key-btn")?.click();
        setAgentErrorText(
          CoreI18n._({
            id: "rvyFY9" /* Please enter your API key to get started. */,
          }),
        );
        scrollChatTo(undefined, true, "after_enter_apikey");
      }
      return;
    }
  };
  const clearErrors = () => {
    setAgentErrorText("");
    setAgentErrorType("");
  };
  /** Explain which licence is needed and scroll to that message. Returns false: the message isn't sent. */
  const askForLicense = (errorText, scrollReason) => {
    setAgentErrorText(errorText);
    setIsLicenseRequired(true);
    setTimeout(() => {
      scrollChatTo(undefined, true, scrollReason);
    }, 300);
    return false;
  };
  const ensureLicensedFeatures = () => {
    clearErrors();
    setIsLicenseRequired(false);
    if (fallbackCharacter?.premium && !chatRuntimeContext.userCanUse("premiumCharacters")) {
      return askForLicense(
        CoreI18n._({
          id: "QJz_m1" /* Please buy a license to start chatting with this character. */,
        }),
        "after_premium_character_error",
      );
    }
    const hasImage = draftAttachments.some((attachment) => attachment.type === "image_url");
    if (hasImage && !chatRuntimeContext.userCanUse("vision")) {
      return askForLicense(
        CoreI18n._({
          id: "tb6hYw" /* Uploading images requires a license with the Premium plan. Please buy or upgrade your lice... */,
        }),
        "after_vision_error",
      );
    }
    if (draftAttachments.length > 0 && !chatRuntimeContext.userCanUse("uploadDocuments")) {
      return askForLicense(
        CoreI18n._({
          id: "k39Ghd" /* Uploading documents requires a license. Please buy a license to continue using this featur... */,
        }),
        "after_upload_documents_error",
      );
    }
    return true;
  };
  const splitQueuedContent = (content) => {
    if (!content || content.indexOf("\n----\n") === -1)
      return {
        content,
        queueItems: [],
      };
    const parts = content.split("\n----\n");
    const queuedMessages = parts
      .slice(1)
      .filter((part) => part.trim())
      .map((part) => ({
        content: part.trim(),
      }));
    return {
      content: parts[0].trim(),
      queueItems: queuedMessages,
    };
  };
  return {
    getActiveResponseGenerators,
    requestMultiResponses,
    getMainResponse,
    ensureReadyToSend,
    clearErrors,
    ensureLicensedFeatures,
    splitQueuedContent,
    isProviderConfigured,
  };
}
