import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { useCallback, useEffect, useMemo } from "react";
import { mergeIntoMessageField } from "../../ChatPage.jsx";
import "../../ui/InteractionHooks.jsx";
export function useChatComposerHandleMessageContentUpdate({
  chatController,
  chatFeatures,
  edittingIndex,
  fallbackCharacter,
  viewedCharacter,
  getMemoriesByEntity,
  isTemporaryChat,
  memorySettings,
  persisted,
  setContent,
  setDraftContent,
  state: draftKey,
  draftAttachments,
}) {
  const isChatFeatureEnabledResult = isChatFeatureEnabled(
    "useMemory",
    chatFeatures,
  );
  const memories = useMemo(
    () =>
      isChatFeatureEnabledResult && fallbackCharacter
        ? getMemoriesByEntity({
            entity: "agent",
            entityID: fallbackCharacter.id,
          })
        : [],
    [isChatFeatureEnabledResult, fallbackCharacter, getMemoriesByEntity],
  );
  const memories2 = useMemo(
    () =>
      isChatFeatureEnabledResult && viewedCharacter?.id
        ? getMemoriesByEntity({
            entity: "agent",
            entityID: viewedCharacter.id,
          })
        : [],
    [isChatFeatureEnabledResult, viewedCharacter?.id, getMemoriesByEntity],
  );
  const activeMemorySettings = isChatFeatureEnabledResult
    ? memorySettings
    : null;
  const clearDraft = useCallback(() => {
    setDraftContent((previousDraftContent) => {
      if (!previousDraftContent || !(draftKey in previousDraftContent))
        return previousDraftContent || {};
      const { [draftKey]: removedDraft, ...rest } = previousDraftContent;
      return rest;
    });
  }, [draftKey, setDraftContent]);
  const handleMessageContentUpdate = useCallback(
    (content) => {
      if (typeof content == "function")
        setContent((previousContent) => {
          const content2 = content(previousContent);
          if (
            !(
              typeof content2 != "string" ||
              edittingIndex !== -1 ||
              isTemporaryChat
            )
          ) {
            setDraftContent((previousDraftContent) =>
              mergeIntoMessageField(previousDraftContent, draftKey, {
                content: content2,
              }),
            );
          }
          return content2;
        });
      else {
        setContent(content);
        if (
          !(
            typeof content != "string" ||
            edittingIndex !== -1 ||
            isTemporaryChat
          )
        ) {
          setDraftContent((previousDraftContent) =>
            mergeIntoMessageField(previousDraftContent, draftKey, {
              content,
            }),
          );
        }
      }
    },
    [draftKey, edittingIndex, isTemporaryChat, setDraftContent, setContent],
  );
  useEffect(() => {
    if (!(edittingIndex !== -1 || isTemporaryChat)) {
      setDraftContent((previousDraftContent) =>
        mergeIntoMessageField(previousDraftContent, draftKey, {
          attachmentFiles: draftAttachments,
        }),
      );
    }
  }, [
    draftKey,
    draftAttachments,
    edittingIndex,
    isTemporaryChat,
    setDraftContent,
  ]);
  useEffect(() => {
    if (isTemporaryChat) {
      clearDraft();
    }
  }, [clearDraft, isTemporaryChat]);
  useEffect(() => {
    if (isTemporaryChat && persisted)
      return () => {
        chatController.stopAllGenerators();
        chatController.destroy();
      };
  }, [chatController, isTemporaryChat, persisted]);
  return {
    clearDraft,
    handleMessageContentUpdate,
    isChatFeatureEnabledResult2: isChatFeatureEnabledResult,
    memories,
    memories2,
    activeMemorySettings,
  };
}
