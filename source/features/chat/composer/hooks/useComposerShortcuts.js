import { useKeyboardShortcut } from "../../useKeyboardShortcut.js";
import { getMessageText } from "../../conversation/messageText.js";
import { assertNoInfiniteLoop } from "../../../../shared/utils/asyncTasks.js";
import { useEffect } from "react";
import * as Lodash from "lodash";

export function useComposerShortcuts({
  focusTextInput,
  clearDraft,
  canUseTemporaryChats,
  chatController,
  chatID,
  currentFolder,
  fallbackCharacter,
  fallbackModel,
  inert,
  isFirstRender,
  isTemporaryChat,
  lastMessage: message,
  modelInfo,
  options,
  persisted,
  selectedMultimodelIDs,
  setActivatePlugins,
  setIsVoiceInputOpen,
  setIsTemporaryChat,
  activeThinkingOptions,
  usedToolNames,
  activeModelParameters,
}) {
  useKeyboardShortcut(
    "/",
    () => {
      focusTextInput();
    },
    {
      enableOnFormTags: false,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${options.togglePlugins}`,
    () => {
      setActivatePlugins((previousActivatePlugins) => !previousActivatePlugins);
    },
    {
      enabled: !inert && !!options.togglePlugins,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${options.toggleTempChat}`,
    () => {
      setIsTemporaryChat((previousIsTemporaryChat) => !previousIsTemporaryChat);
      clearDraft();
    },
    {
      enabled: !!(
        canUseTemporaryChats &&
        !inert &&
        options.toggleTempChat &&
        !isTemporaryChat &&
        !persisted &&
        !currentFolder
      ),
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${options.copyLastMessage}`,
    () => {
      const messageText = getMessageText(message?.content);
      if (messageText) {
        navigator.clipboard.writeText(messageText);
      }
    },
    {
      enabled: !!options.copyLastMessage,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${options.openVoiceInput}`,
    () => {
      setIsVoiceInputOpen(true);
    },
    {
      enabled: !inert && !!options.openVoiceInput,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useEffect(() => {
    if (!(isFirstRender || !chatID || !persisted || isTemporaryChat)) {
      assertNoInfiniteLoop("saveChat");
      chatController.saveChat((previousChat) => ({
        createdAt: previousChat.createdAt || new Date(),
        model: fallbackModel,
        modelInfo: Lodash.default.pick(modelInfo, ["title", "id", "iconUrl"]),
        character: fallbackCharacter
          ? {
              id: fallbackCharacter.id,
              title: fallbackCharacter.title,
              avatarURL: fallbackCharacter.avatarURL,
            }
          : null,
        linkedPlugins: usedToolNames,
        chatParams: activeModelParameters,
        selectedMultimodelIDs,
        updatedAt: new Date(),
        syncedAt: null,
      }));
    }
  }, [
    activeModelParameters,
    fallbackCharacter,
    modelInfo,
    fallbackModel,
    selectedMultimodelIDs,
    activeThinkingOptions,
  ]);
}
