import { chatComposerHandler3 } from "../ChatComposerHandlers/chatComposerHandler3.jsx";
import * as React from "react";
import { appendReplyAndSubmit2 } from "../ChatComposerHandlers/appendReplyAndSubmit2.jsx";
import { resolveStoredLocale } from "../../LocaleCookie.jsx";
import SupportedLocaleCatalog from "../../data/SupportedLocaleCatalog.jsx";
import { chatTitlePrompt } from "../../ChatUtilities.jsx";
import { chatComposerHandler4 } from "../ChatComposerHandlers/chatComposerHandler4.jsx";
import { chatComposerCallback7 } from "../ChatComposerHandlers/chatComposerCallback7.jsx";
export function useChatComposerAppendReplyAndSubmit({
  automaticTitle,
  callback,
  callback10,
  callback13,
  callback17,
  callback19,
  callback21,
  callback22,
  callback23,
  callback30,
  callback31,
  callback32,
  callback33,
  callback35,
  callback36,
  callback37,
  callback5,
  callback9,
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
  matches4,
  matches7,
  matches8,
  messages,
  metadata,
  modelInfo,
  onNewChatPersisted,
  onTemporaryChatStarted,
  persisted,
  ref2,
  ref4,
  selectedMultimodelIDs,
  setInert,
  setPersisted,
  setShowFirstMsgTooltip,
  setState,
  setState3,
  state3,
  state4,
  streaming3,
  titleGenerationSettings,
  value26,
  value28,
  value32,
}) {
  let callback38 = () =>
    chatComposerHandler3({
      appendReplyAndSubmit,
      callback22,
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
      matches4,
      ref2,
      ref4,
      setInert,
      setShowFirstMsgTooltip,
      setState3,
      state3,
      state4,
      value32,
    });
  let callback39 = React.useEffectEvent(() => {
    if (ref2.current && !ref4.current.pendingAttachmentSet.size) {
      callback5();
      callback38();
    }
  });
  React.useEffect(() => {
    inert && state4.size === 0 && callback39();
  }, [inert, state4.size]);
  let appendReplyAndSubmit = (...args) =>
    appendReplyAndSubmit2(
      {
        automaticTitle,
        callback,
        callback10,
        callback13,
        callback17,
        callback19,
        callback21,
        callback30,
        callback31,
        callback32,
        callback40,
        callback9,
        chatController,
        chatID,
        chatTitle,
        fallbackCharacter,
        fallbackModel,
        isTemporaryChat,
        matches7,
        matches8,
        messages,
        modelInfo,
        onNewChatPersisted,
        onTemporaryChatStarted,
        persisted,
        selectedMultimodelIDs,
        setPersisted,
        setState,
        streaming3,
        value26,
      },
      ...args,
    );
  let callback40 = React.useCallback(
    async (value6) => {
      let storedLocale = resolveStoredLocale() || "en",
        found = SupportedLocaleCatalog.find(
          (item) => item.locale === storedLocale,
        ),
        prompt = titleGenerationSettings?.prompt,
        isMissing4 = !!prompt && prompt !== chatTitlePrompt,
        chatTitleGenerationPrompt =
          metadata?.chatTitleGenerationPrompt || (isMissing4 ? prompt : ""),
        text5 =
          chatTitleGenerationPrompt || !found ? "" : `Answer in ${found.name}`;
      chatController.updateCreateGenerator(callback23);
      return await chatController.generateChatTitle({
        messages: value6,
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
    callback38,
    callback40,
  };
}
