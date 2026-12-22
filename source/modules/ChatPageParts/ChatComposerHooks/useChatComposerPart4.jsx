import * as React from "react";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import {
  handleHistoryMessagesResponseID,
  chatTitlePrompt,
} from "../../ChatUtilities.jsx";
import { chatComposerCallback6 } from "../ChatComposerHandlers/chatComposerCallback6.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { chatComposerHandler2 } from "../ChatComposerHandlers/chatComposerHandler2.jsx";
import { chatComposerHandler3 } from "../ChatComposerHandlers/chatComposerHandler3.jsx";
import { appendReplyAndSubmit2 } from "../ChatComposerHandlers/appendReplyAndSubmit2.jsx";
import { resolveStoredLocale } from "../../LocaleCookie.jsx";
import SupportedLocaleCatalog from "../../data/SupportedLocaleCatalog.jsx";
import { chatComposerHandler4 } from "../ChatComposerHandlers/chatComposerHandler4.jsx";
import { chatComposerCallback7 } from "../ChatComposerHandlers/chatComposerCallback7.jsx";
export function useChatComposerPart4({
  authenticated,
  callback,
  callback10,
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
  isMissing6,
  items5,
  modelInfo,
  onUnauthorized,
  queueDelaySeconds,
  selectedMultimodelIDs,
  setFlag7,
  setInputQueue,
  setPlugin,
  setText,
  setText2,
  state3,
  state4,
  state9,
  value10,
  value20,
  value26,
}) {
  let callback30 = React.useCallback(
    () =>
      chatController
        .getActiveGenerators()
        ?.filter((item) => item.getMetadata()?.type === "GEN_MULTI_RESPONSE")
        .reduce((accumulator, item) => {
          let responseID = item.getMetadata()?.responseID;
          responseID && (accumulator[responseID] = item);
          return accumulator;
        }, {}),
    [chatController],
  );
  let callback31 = React.useCallback(
    (list, { queuedMessages = [] } = {}) => {
      let options2,
        listEntry = list[list.length - 1];
      if (listEntry.type === "tm_multi_responses") options2 = listEntry;
      else {
        options2 = {
          uuid: uuidv4(),
          type: "tm_multi_responses",
          responses: selectedMultimodelIDs.map((selectedMultimodelID) => ({
            id: uuidv4(),
            model: selectedMultimodelID,
            messages: [],
          })),
          createdAt: new Date(),
        };
        callback((items) => [...items, options2]);
      }
      let callback30Result = callback30(),
        items2 = [...(inputQueue || []), ...queuedMessages];
      for (let item of (setInputQueue([]),
      chatController.setLoading(true),
      options2.responses))
        callback30Result[item.id] ||
          callback27({
            response: item,
            messageUUID: options2.uuid,
            historyMessages: handleHistoryMessagesResponseID({
              historyMessages: list,
              responseID: item.id,
            }),
            queuedMessages: items2,
          });
    },
    [
      callback,
      callback27,
      chatController,
      callback30,
      selectedMultimodelIDs,
      inputQueue,
    ],
  );
  let callback32 = React.useCallback(
    (...args) =>
      chatComposerCallback6(
        {
          callback10,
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
          isMissing6,
          items5,
          modelInfo,
          queueDelaySeconds,
          setPlugin,
          setText,
          state9,
          value10,
          value20,
          value26,
        },
        ...args,
      ),
    [
      callback28,
      isMissing6,
      fallbackCharacter,
      chatID,
      value26,
      callback23,
      currentFolder,
      value10,
      enableKB,
      items5,
      i18n,
      inputQueue,
      callback10,
      state9,
      enableBackgroundMode,
      chatController,
      queueDelaySeconds,
      modelInfo?.id,
      value20,
      enhancedRendering,
    ],
  );
  let value33 = React.useMemo(
    () =>
      !modelInfo.providerID || checkProviderConfigured(modelInfo.providerID),
    [modelInfo?.providerID, checkProviderConfigured],
  );
  let callback33 = ({ allowPendingAttachments = false } = {}) => {
    if (!state4.size || allowPendingAttachments)
      return !authenticated && onUnauthorized
        ? void onUnauthorized()
        : !!value33 ||
            void (!authenticated && onUnauthorized
              ? onUnauthorized()
              : (window.document.getElementById("enter-api-key-btn")?.click(),
                setText(
                  CoreI18n._({
                    id: "rvyFY9",
                  }),
                ),
                callback10(undefined, true, "after_enter_apikey")));
  };
  let callback34 = () => {
    setText("");
    setText2("");
  };
  let callback35 = () =>
    (callback34(),
    setFlag7(false),
    fallbackCharacter &&
      fallbackCharacter.premium &&
      !chatRuntimeContext.userCanUse("premiumCharacters"))
      ? (setText(
          CoreI18n._({
            id: "QJz_m1",
          }),
        ),
        setFlag7(true),
        setTimeout(() => {
          callback10(undefined, true, "after_premium_character_error");
        }, 300),
        false)
      : state3.some((item) => item.type === "image_url") &&
          !chatRuntimeContext.userCanUse("vision")
        ? (setText(
            CoreI18n._({
              id: "tb6hYw",
            }),
          ),
          setFlag7(true),
          setTimeout(() => {
            callback10(undefined, true, "after_vision_error");
          }, 300),
          false)
        : !(state3.length > 0) ||
          !!chatRuntimeContext.userCanUse("uploadDocuments") ||
          (setText(
            CoreI18n._({
              id: "k39Ghd",
            }),
          ),
          setFlag7(true),
          setTimeout(() => {
            callback10(undefined, true, "after_upload_documents_error");
          }, 300),
          false);
  let callback36 = (text5) => {
    if (!text5 || -1 === text5.indexOf("\n----\n"))
      return {
        content: text5,
        queueItems: [],
      };
    let parts = text5.split("\n----\n"),
      mapped = parts
        .slice(1)
        .filter((item) => item.trim())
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
    callback32,
    callback33,
    callback34,
    callback35,
    callback36,
    value33,
  };
}
