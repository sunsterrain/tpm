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
  callback23,
  callback27,
  callback28,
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
  canUseOwnKeys: isMissing,
  items5,
  modelInfo,
  onUnauthorized,
  queueDelaySeconds,
  selectedMultimodelIDs,
  setFlag7: setFlag,
  setInputQueue,
  setPlugin,
  setText,
  setText2,
  draftAttachments,
  pendingUploads,
  activeThinkingOptions,
  currentUserProfile,
  activeMemorySettings,
  activeModelParameters,
}) {
  const callback30 = useCallback(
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
  const callback31 = useCallback(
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
      const callback30Result = callback30();
      const queuedMessages2 = [...(inputQueue || []), ...queuedMessages];
      for (const item of (setInputQueue([]),
      chatController.setLoading(true),
      listEntry2.responses)) {
        if (!callback30Result[item.id]) {
          callback27({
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
      callback27,
      chatController,
      callback30,
      selectedMultimodelIDs,
      inputQueue,
    ],
  );
  const getMainResponse = useCallback(
    (...args) =>
      generateMainResponse(
        {
          scrollChatTo,
          callback23,
          callback28,
          callback34,
          chatController,
          chatID,
          currentFolder,
          enableBackgroundMode,
          enableKB,
          enhancedRendering,
          fallbackCharacter,
          i18n,
          inputQueue,
          canUseOwnKeys: isMissing,
          items5,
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
      callback28,
      isMissing,
      fallbackCharacter,
      chatID,
      activeModelParameters,
      callback23,
      currentFolder,
      currentUserProfile,
      enableKB,
      items5,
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
  const value33 = useMemo(
    () =>
      !modelInfo.providerID || checkProviderConfigured(modelInfo.providerID),
    [modelInfo?.providerID, checkProviderConfigured],
  );
  const callback33 = ({ allowPendingAttachments = false } = {}) => {
    if (!pendingUploads.size || allowPendingAttachments)
      return !authenticated && onUnauthorized
        ? void onUnauthorized()
        : !!value33 ||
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
  const callback34 = () => {
    setText("");
    setText2("");
  };
  const callback35 = () =>
    (callback34(),
    setFlag(false),
    fallbackCharacter &&
      fallbackCharacter.premium &&
      !chatRuntimeContext.userCanUse("premiumCharacters"))
      ? (setText(
          CoreI18n._({
            id: "QJz_m1" /* Please buy a license to start chatting with this character. */,
          }),
        ),
        setFlag(true),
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
          setFlag(true),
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
          setFlag(true),
          setTimeout(() => {
            scrollChatTo(undefined, true, "after_upload_documents_error");
          }, 300),
          false);
  const callback36 = (content) => {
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
    callback30,
    callback31,
    callback32: getMainResponse,
    callback33,
    callback34,
    callback35,
    callback36,
    value33,
  };
}
