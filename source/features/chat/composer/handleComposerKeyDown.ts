import type { Agent, Message } from "../../../shared/types";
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
    submitMessage: (...args: any[]) => any;
    editingIndex: number;
    saveEditedMessage: (...args: any[]) => any;
    draftContent: any;
    draftAttachments: any;
    enterToSend: any;
    hasDraftContent: boolean;
    loading: boolean;
    startEditingMessage: (...args: any[]) => any;
    messages: Message[];
    cancelEditing: any;
    character: Agent;
    setCharacter: (value: any) => void;
    fallbackCharacter: Agent;
    isNewChat: boolean;
    onNewChatRequested: (...args: any[]) => any;
    dialogs: any;
    isOutputSettingsOpen: boolean;
    setIsOutputSettingsOpen: (value: any) => void;
    stopGenerators: (...args: any[]) => any;
    selectNextPlaceholder: any;
  },
  event: any,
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
