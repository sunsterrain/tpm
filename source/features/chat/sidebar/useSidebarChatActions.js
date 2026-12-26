import { isWideViewport } from "../../../shared/utils/browser.js";
import { useCallback } from "react";

/** What the chats in the sidebar can do: open, delete, export, filter by tag, and starting a new one. */
export function useSidebarChatActions({
  onNewChatRequested,
  chatID,
  setSidebarOpen,
  onDeleteChats,
  setTags,
  setChat,
  onExportChats,
  onChatSelected,
  searchText,
}) {
  const startNewChat = async () => {
    if (!((await onNewChatRequested()) !== chatID && isWideViewport())) {
      setSidebarOpen(false);
    }
    setTimeout(() => {
      document.getElementById("chat-input-textbox")?.focus();
    }, 100);
  };
  const handleDelete = useCallback(
    (targetChatID) => onDeleteChats([targetChatID]),
    [onDeleteChats],
  );
  const handleSelectTag = useCallback((tag) => setTags([tag]), []);
  const handleOpenTagsPopup = useCallback((chat) => {
    setChat(chat);
  }, []);
  const handleExport = useCallback(
    (targetChatID) => onExportChats([targetChatID]),
    [onExportChats],
  );
  const handleSelect = useCallback(
    (listedChat) => {
      onChatSelected(listedChat, {
        search: searchText,
      });
      if (isWideViewport()) {
        if (listedChat.id === chatID) {
          setSidebarOpen(false);
          setTimeout(() => {
            document.getElementById("chat-input-textbox")?.focus();
          }, 200);
        }
      } else setSidebarOpen(false);
    },
    [onChatSelected, searchText, setSidebarOpen, chatID],
  );
  return {
    startNewChat,
    handleDelete,
    handleSelectTag,
    handleOpenTagsPopup,
    handleExport,
    handleSelect,
  };
}
