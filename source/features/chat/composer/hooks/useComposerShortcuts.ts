import type { ChatController } from "../../generation/ChatController.ts";
import type { Agent, Folder, Message, Model, ModelParameters } from "../../../../shared/types";
import { useKeyboardShortcut } from "../../useKeyboardShortcut.ts";
import { getMessageText } from "../../conversation/messageText.ts";
import { assertNoInfiniteLoop } from "../../../../shared/utils/asyncTasks.ts";
import { useEffect } from "react";
import lodash from "lodash";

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
  dialogs,
  setIsTemporaryChat,
  activeThinkingOptions,
  usedToolNames,
  activeModelParameters,
}: {
  focusTextInput: () => any;
  clearDraft: () => void;
  canUseTemporaryChats: boolean;
  chatController: ChatController;
  chatID: string;
  currentFolder: Folder | null | undefined;
  fallbackCharacter: Agent;
  fallbackModel: string;
  inert: boolean;
  isFirstRender: boolean;
  isTemporaryChat: boolean;
  lastMessage: Message;
  modelInfo: Model;
  options: Record<string, any>;
  persisted: boolean;
  selectedMultimodelIDs: string[];
  setActivatePlugins: (value: (previousActivatePlugins: boolean) => boolean) => void;
  dialogs: Record<string, { isOpen: boolean; setOpen: (nextOpen: boolean) => void }>;
  setIsTemporaryChat: (value: (previousIsTemporaryChat: boolean) => boolean) => void;
  activeThinkingOptions: Record<string, any>;
  usedToolNames: any[];
  activeModelParameters: ModelParameters;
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
      setActivatePlugins((previousActivatePlugins: boolean) => !previousActivatePlugins);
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
      setIsTemporaryChat((previousIsTemporaryChat: boolean) => !previousIsTemporaryChat);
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
      dialogs.voiceInput.setOpen(true);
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
      chatController.saveChat((previousChat: any) => ({
        createdAt: previousChat.createdAt || new Date(),
        model: fallbackModel,
        modelInfo: lodash.pick(modelInfo, ["title", "id", "iconUrl"]),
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
