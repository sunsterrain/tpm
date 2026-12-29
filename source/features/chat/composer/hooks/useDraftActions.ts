import type { ChatController } from "../../generation/ChatController.ts";
import type { Dispatch } from "react";
import type { Agent } from "../../../../shared/types";
import { isChatFeatureEnabled } from "../../chatFeatures.ts";
import { useCallback, useEffect, useMemo } from "react";
import { mergeIntoMessageField } from "../../generation/mergeIntoMessageField.ts";
import type { MemorySettings } from "../../../../shared/types";

export function useDraftActions({
  chatController,
  chatFeatures,
  editingIndex,
  fallbackCharacter,
  viewedCharacter,
  getMemoriesByEntity,
  isTemporaryChat,
  memorySettings,
  persisted,
  setContent,
  setDraftContent,
  draftKey,
  draftAttachments,
}: {
  chatController: ChatController;
  chatFeatures: Record<string, any> | null | undefined;
  editingIndex: number;
  fallbackCharacter: Agent;
  viewedCharacter: Agent;
  getMemoriesByEntity: (...args: any[]) => any;
  isTemporaryChat: boolean;
  memorySettings: MemorySettings;
  persisted: boolean;
  setContent: Dispatch<any>;
  setDraftContent: (
    nextStateOrUpdater:
      | Record<string, any>
      | ((previousState: Record<string, any>) => Record<string, any>),
  ) => void;
  draftKey: string;
  draftAttachments: any;
}) {
  const canShowMultiResponseInfo = isChatFeatureEnabled("useMemory", chatFeatures);
  const memories = useMemo(
    () =>
      canShowMultiResponseInfo && fallbackCharacter
        ? getMemoriesByEntity({
            entity: "agent",
            entityID: fallbackCharacter.id,
          })
        : [],
    [canShowMultiResponseInfo, fallbackCharacter, getMemoriesByEntity],
  );
  const viewedCharacterMemories = useMemo(
    () =>
      canShowMultiResponseInfo && viewedCharacter?.id
        ? getMemoriesByEntity({
            entity: "agent",
            entityID: viewedCharacter.id,
          })
        : [],
    [canShowMultiResponseInfo, viewedCharacter?.id, getMemoriesByEntity],
  );
  const activeMemorySettings = canShowMultiResponseInfo ? memorySettings : null;
  const clearDraft = useCallback(() => {
    setDraftContent((previousDraftContent) => {
      if (!previousDraftContent || !(draftKey in previousDraftContent))
        return previousDraftContent || {};
      const { [draftKey]: removedDraft, ...rest } = previousDraftContent;
      return rest;
    });
  }, [draftKey, setDraftContent]);
  const handleMessageContentUpdate = useCallback(
    (content: string | null | undefined | ((previousContent: any) => any)) => {
      if (typeof content == "function")
        setContent((previousContent: any) => {
          const nextContent = content(previousContent);
          if (!(typeof nextContent != "string" || editingIndex !== -1 || isTemporaryChat)) {
            setDraftContent((previousDraftContent) =>
              mergeIntoMessageField(previousDraftContent, draftKey, {
                content: nextContent,
              }),
            );
          }
          return nextContent;
        });
      else {
        setContent(content);
        if (!(typeof content != "string" || editingIndex !== -1 || isTemporaryChat)) {
          setDraftContent((previousDraftContent) =>
            mergeIntoMessageField(previousDraftContent, draftKey, {
              content,
            }),
          );
        }
      }
    },
    [draftKey, editingIndex, isTemporaryChat, setDraftContent, setContent],
  );
  useEffect(() => {
    if (!(editingIndex !== -1 || isTemporaryChat)) {
      setDraftContent((previousDraftContent) =>
        mergeIntoMessageField(previousDraftContent, draftKey, {
          attachmentFiles: draftAttachments,
        }),
      );
    }
  }, [draftKey, draftAttachments, editingIndex, isTemporaryChat, setDraftContent]);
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
    canUseMemory: canShowMultiResponseInfo,
    memories,
    viewedCharacterMemories,
    activeMemorySettings,
  };
}
