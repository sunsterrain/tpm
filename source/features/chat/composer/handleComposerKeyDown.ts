import type { KeyboardEvent } from "react";
import type { Dispatch } from "react";
import type { Agent, Message, Chat } from "../../../shared/types";
/** Handles the keys that send, edit or open a picker from the message box. */
export function handleComposerKeyDown(
  {
    submitMessage,
    editingIndex,
    saveEditedMessage,
    draftContent,
    draftAttachments,
    enterToSend,
    hasDraftContent,
    loading,
    startEditingMessage,
    messages,
    cancelEditing,
    character,
    setCharacter,
    fallbackCharacter,
    isNewChat,
    onNewChatRequested,
    dialogs,
    isOutputSettingsOpen,
    setIsOutputSettingsOpen,
    stopGenerators,
    selectNextPlaceholder,
  }: {
    submitMessage: () => Promise<void>;
    editingIndex: number;
    saveEditedMessage: (changes: Record<string, any>) => void;
    draftContent: any;
    draftAttachments: any;
    enterToSend: boolean;
    hasDraftContent: boolean;
    loading: boolean;
    startEditingMessage: (editingIndex: number) => void;
    messages: Message[];
    cancelEditing: () => void;
    character: Agent;
    setCharacter: Dispatch<any>;
    fallbackCharacter: Agent;
    isNewChat: boolean;
    onNewChatRequested: (
      value?:
        | {
            clonedChat?: Chat | undefined;
            defaultEditting?: boolean | undefined;
            character?: Agent | undefined;
          }
        | undefined,
    ) => void;
    dialogs: {
      [k: string]: {
        isOpen: any;
        setOpen: (nextOpen: boolean | ((wasOpen: boolean) => boolean)) => void;
      };
    };
    isOutputSettingsOpen: boolean;
    setIsOutputSettingsOpen: (value: boolean) => void;
    stopGenerators: () => Promise<void>;
    selectNextPlaceholder: () => any;
  },
  event: KeyboardEvent<HTMLElement> & { isComposing?: boolean },
) {
  if (!event.isComposing && event.keyCode !== 229) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey) && !event.shiftKey) {
      event.preventDefault();
      submitMessage();
      return;
    }
    if (event.key === "Enter" && event.altKey && editingIndex > -1) {
      saveEditedMessage({
        editingIndex,
        content: draftContent,
        attachmentFiles: draftAttachments,
        regenerate: false,
      });
      return;
    }
    if (event.key === "Enter" && enterToSend && !event.shiftKey) {
      event.preventDefault();
      submitMessage();
      return;
    }
    if (event.key === "ArrowUp" && !hasDraftContent && !loading) {
      event.preventDefault();
      startEditingMessage(messages.findLastIndex((message: Message) => message.role === "user"));
      return;
    }
    if (event.key === "Escape" && editingIndex > -1) {
      event.preventDefault();
      cancelEditing();
      return;
    }
    if (event.key === "Escape" && character) {
      event.preventDefault();
      setCharacter(null);
      return;
    }
    if (event.key === "Escape" && fallbackCharacter && isNewChat) {
      event.preventDefault();
      onNewChatRequested();
      return;
    }
    if (event.key === "Escape" && dialogs.agentList.isOpen) {
      event.preventDefault();
      dialogs.agentList.setOpen(false);
      return;
    }
    if (event.key === "Escape" && isOutputSettingsOpen) {
      event.preventDefault();
      setIsOutputSettingsOpen(false);
      return;
    }
    if (event.key === "Escape" && loading && !draftContent) {
      event.preventDefault();
      stopGenerators();
      return;
    }
    if (event.key === "Tab" && draftContent && selectNextPlaceholder()) {
      event.preventDefault();
    }
  }
}
