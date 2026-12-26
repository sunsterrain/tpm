import type { Chat } from "../../../shared/types";
import { isWideViewport } from "../../../shared/utils/browser.ts";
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
}: {
  onNewChatRequested: (...args: any[]) => any;
  chatID: string;
  setSidebarOpen: (value: any) => void;
  onDeleteChats: (...args: any[]) => any;
  setTags: (value: any) => void;
  setChat: (value: any) => void;
  onExportChats: (...args: any[]) => any;
  onChatSelected: (...args: any[]) => any;
  searchText: string;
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
    (targetChatID: string) => onDeleteChats([targetChatID]),
    [onDeleteChats],
  );
  const handleSelectTag = useCallback((tag: string) => setTags([tag]), []);
  const handleOpenTagsPopup = useCallback((chat: Chat) => {
    setChat(chat);
  }, []);
  const handleExport = useCallback(
    (targetChatID: string) => onExportChats([targetChatID]),
    [onExportChats],
  );
  const handleSelect = useCallback(
    (listedChat: any) => {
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
