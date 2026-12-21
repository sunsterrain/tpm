import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import * as React from "react";
import { mergeIntoMessageField } from "../../ChatPage.jsx";
import { useClickOutside } from "../../ui/InteractionHooks.jsx";
export function useChatComposerHandleMessageContentUpdate({
  chatController,
  chatFeatures,
  edittingIndex,
  fallbackCharacter,
  flag10,
  getMemoriesByEntity,
  isTemporaryChat,
  memorySettings,
  persisted,
  setContent,
  setDraftContent,
  state,
  state3,
}) {
  let isChatFeatureEnabledResult2 = isChatFeatureEnabled(
    "useMemory",
    chatFeatures,
  );
  let memories = React.useMemo(
    () =>
      isChatFeatureEnabledResult2 && fallbackCharacter
        ? getMemoriesByEntity({
            entity: "agent",
            entityID: fallbackCharacter.id,
          })
        : [],
    [isChatFeatureEnabledResult2, fallbackCharacter, getMemoriesByEntity],
  );
  let memories2 = React.useMemo(
    () =>
      isChatFeatureEnabledResult2 && flag10?.id
        ? getMemoriesByEntity({
            entity: "agent",
            entityID: flag10.id,
          })
        : [],
    [isChatFeatureEnabledResult2, flag10?.id, getMemoriesByEntity],
  );
  let value20 = isChatFeatureEnabledResult2 ? memorySettings : null;
  let callback9 = React.useCallback(() => {
    setDraftContent((previousDraftContent) => {
      if (!previousDraftContent || !(state in previousDraftContent))
        return previousDraftContent || {};
      let { [state]: value6, ...value14 } = previousDraftContent;
      return value14;
    });
  }, [state, setDraftContent]);
  let handleMessageContentUpdate = React.useCallback(
    (callback6) => {
      if ("function" == typeof callback6)
        setContent((previousContent) => {
          let text5 = callback6(previousContent);
          "string" != typeof text5 ||
            -1 !== edittingIndex ||
            isTemporaryChat ||
            setDraftContent((previousDraftContent) =>
              mergeIntoMessageField(previousDraftContent, state, {
                content: text5,
              }),
            );
          return text5;
        });
      else {
        setContent(callback6);
        "string" != typeof callback6 ||
          -1 !== edittingIndex ||
          isTemporaryChat ||
          setDraftContent((previousDraftContent) =>
            mergeIntoMessageField(previousDraftContent, state, {
              content: callback6,
            }),
          );
      }
    },
    [state, edittingIndex, isTemporaryChat, setDraftContent, setContent],
  );
  React.useEffect(() => {
    -1 !== edittingIndex ||
      isTemporaryChat ||
      setDraftContent((previousDraftContent) =>
        mergeIntoMessageField(previousDraftContent, state, {
          attachmentFiles: state3,
        }),
      );
  }, [state, state3, edittingIndex, isTemporaryChat, setDraftContent]);
  React.useEffect(() => {
    isTemporaryChat && callback9();
  }, [callback9, isTemporaryChat]);
  React.useEffect(() => {
    if (isTemporaryChat && persisted)
      return () => {
        chatController.stopAllGenerators();
        chatController.destroy();
      };
  }, [chatController, isTemporaryChat, persisted]);
  return {
    callback9,
    handleMessageContentUpdate,
    isChatFeatureEnabledResult2,
    memories,
    memories2,
    value20,
  };
}
