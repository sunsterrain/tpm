import { useCallback, useMemo } from "react";
import { v4 as uuidv4 } from "uuid";
import { handleHistoryMessagesResponseID } from "../../ChatUtilities.jsx";
import { generateMainResponse } from "../ChatComposerHandlers/generateMainResponse.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import "../ChatComposerHandlers/saveEditedMessage.jsx";
import "../ChatComposerHandlers/submitMessage.jsx";
import "../ChatComposerHandlers/persistChatAfterReply.jsx";
import "../../LocaleCookie.jsx";
import "../../data/SupportedLocaleCatalog.jsx";
import "../ChatComposerHandlers/getPromptSearchRange.jsx";
import "../ChatComposerHandlers/regenerateFromMessage.jsx";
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
  setPlugin,
  setText,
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
        ?.filter(
          (activeGenerator) =>
            activeGenerator.getMetadata()?.type === "GEN_MULTI_RESPONSE",
        )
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
      let listEntry2;
      const listEntry = historyMessages[historyMessages.length - 1];
      if (listEntry.type === "tm_multi_responses") listEntry2 = listEntry;
      else {
        listEntry2 = {
          uuid: uuidv4(),
          type: "tm_multi_responses",
          responses: selectedMultimodelIDs.map((selectedMultimodelID) => ({
            id: uuidv4(),
            model: selectedMultimodelID,
            messages: [],
          })),
          createdAt: new Date(),
        };
        persistMessages((items) => [...items, listEntry2]);
      }
      const activeResponseGenerators = getActiveResponseGenerators();
      const queuedMessages2 = [...(inputQueue || []), ...queuedMessages];
      for (const item of (setInputQueue([]),
      chatController.setLoading(true),
      listEntry2.responses)) {
        if (!activeResponseGenerators[item.id]) {
          generateMultiResponse({
            response: item,
            messageUUID: listEntry2.uuid,
            historyMessages: handleHistoryMessagesResponseID({
              historyMessages,
              responseID: item.id,
            }),
            queuedMessages: queuedMessages2,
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
          setPlugin,
          setText,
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
    () =>
      !modelInfo.providerID || checkProviderConfigured(modelInfo.providerID),
    [modelInfo?.providerID, checkProviderConfigured],
  );
  const ensureReadyToSend = ({ allowPendingAttachments = false } = {}) => {
    if (!pendingUploads.size || allowPendingAttachments)
      return !authenticated && onUnauthorized
        ? void onUnauthorized()
        : !!isProviderConfigured ||
            void (!authenticated && onUnauthorized
              ? onUnauthorized()
              : (window.document.getElementById("enter-api-key-btn")?.click(),
                setText(
                  CoreI18n._({
                    id: "rvyFY9" /* Please enter your API key to get started. */,
                  }),
                ),
                scrollChatTo(undefined, true, "after_enter_apikey")));
  };
  const clearErrors = () => {
    setText("");
    setAgentErrorType("");
  };
  const ensureLicensedFeatures = () =>
    (clearErrors(),
    setIsLicenseRequired(false),
    fallbackCharacter &&
      fallbackCharacter.premium &&
      !chatRuntimeContext.userCanUse("premiumCharacters"))
      ? (setText(
          CoreI18n._({
            id: "QJz_m1" /* Please buy a license to start chatting with this character. */,
          }),
        ),
        setIsLicenseRequired(true),
        setTimeout(() => {
          scrollChatTo(undefined, true, "after_premium_character_error");
        }, 300),
        false)
      : draftAttachments.some(
            (draftAttachment) => draftAttachment.type === "image_url",
          ) && !chatRuntimeContext.userCanUse("vision")
        ? (setText(
            CoreI18n._({
              id: "tb6hYw" /* Uploading images requires a license with the Premium plan. Please buy or upgrade your lice... */,
            }),
          ),
          setIsLicenseRequired(true),
          setTimeout(() => {
            scrollChatTo(undefined, true, "after_vision_error");
          }, 300),
          false)
        : !(draftAttachments.length > 0) ||
          !!chatRuntimeContext.userCanUse("uploadDocuments") ||
          (setText(
            CoreI18n._({
              id: "k39Ghd" /* Uploading documents requires a license. Please buy a license to continue using this featur... */,
            }),
          ),
          setIsLicenseRequired(true),
          setTimeout(() => {
            scrollChatTo(undefined, true, "after_upload_documents_error");
          }, 300),
          false);
  const splitQueuedContent = (content) => {
    if (!content || content.indexOf("\n----\n") === -1)
      return {
        content,
        queueItems: [],
      };
    const parts = content.split("\n----\n");
    const mapped = parts
      .slice(1)
      .filter((part) => part.trim())
      .map((item) => ({
        content: item.trim(),
      }));
    return {
      content: parts[0].trim(),
      queueItems: mapped,
    };
  };
  return {
    getActiveResponseGenerators,
    requestMultiResponses,
    getMainResponse: getMainResponse,
    ensureReadyToSend,
    clearErrors,
    ensureLicensedFeatures,
    splitQueuedContent,
    isProviderConfigured,
  };
}
