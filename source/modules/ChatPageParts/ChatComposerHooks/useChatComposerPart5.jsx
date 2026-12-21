import { useKeyboardShortcut } from "../useKeyboardShortcut.jsx";
import {
  getMessageText,
  _3 as ChatUtilities__3,
  isChatFeatureEnabled,
} from "../../ChatUtilities.jsx";
import * as React from "react";
import * as Lodash from "lodash";
import { replaceFirstTextPart } from "../../ChatPage.jsx";
export function useChatComposerPart5({
  callback17,
  callback9,
  canUseTemporaryChats,
  chatController,
  chatID,
  currentFolder,
  fallbackCharacter,
  fallbackModel,
  inert,
  isFirstRender,
  isTemporaryChat,
  message2,
  modelInfo,
  options,
  persisted,
  selectedMultimodelIDs,
  setActivatePlugins,
  setFlag12,
  setIsTemporaryChat,
  state9,
  value25,
  value26,
}) {
  useKeyboardShortcut(
    "/",
    () => {
      callback17();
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
      callback9();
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
      let messageText = getMessageText(message2?.content);
      messageText && navigator.clipboard.writeText(messageText);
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
      setFlag12(true);
    },
    {
      enabled: !inert && !!options.openVoiceInput,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  React.useEffect(() => {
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
        linkedPlugins: value25,
        chatParams: value26,
        selectedMultimodelIDs,
        updatedAt: new Date(),
        syncedAt: null,
      }));
    }
  }, [
    value26,
    fallbackCharacter,
    modelInfo,
    fallbackModel,
    selectedMultimodelIDs,
    state9,
  ]);
}
