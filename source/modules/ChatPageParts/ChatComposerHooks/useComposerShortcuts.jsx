import { useKeyboardShortcut } from "../useKeyboardShortcut.jsx";
import {
  getMessageText,
  _3 as ChatUtilities__3,
} from "../../ChatUtilities.jsx";
import { useEffect } from "react";
import * as Lodash from "lodash";
import "../../ChatPage.jsx";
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
  setFlag12: setFlag,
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
      setFlag(true);
    },
    {
      enabled: !inert && !!options.openVoiceInput,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useEffect(() => {
    if (!(isFirstRender || !chatID || !persisted || isTemporaryChat)) {
      ChatUtilities__3("saveChat");
      chatController.saveChat((value6) => ({
        createdAt: value6.createdAt || new Date(),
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
