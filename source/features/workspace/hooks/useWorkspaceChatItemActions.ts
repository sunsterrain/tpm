import type { WorkspaceDialogs } from "./useWorkspaceDialogState.ts";
import type { WorkspaceChatState } from "./useWorkspaceChatState.ts";
import type { WorkspaceAccount } from "./useWorkspaceAccount.ts";
import { useCallback, useEffect } from "react";
import type { Agent, Chat } from "../../../shared/types";
import { parseChatHash } from "../../chat/history/chatList.ts";

export function useWorkspaceChatItemActions({
  dialogs,
  chatState,
  account,
  updateChatFields,
  openChat,
  mergeUpdatedChats,
  setChatsArchived,
  handleNewChatRequested,
}: {
  dialogs: WorkspaceDialogs;
  chatState: WorkspaceChatState;
  account: WorkspaceAccount;
  updateChatFields: (
    targetChatID: string,
    fields:
      | {
          character: { id: string; title: string; avatarURL: string | undefined };
          chatParams: null;
          updatedAt: Date;
          syncedAt: null;
        }
      | { chatTitle: string; syncedAt: null },
  ) => Promise<any>;
  openChat: (...args: any[]) => any;
  mergeUpdatedChats: (updatedChats: Record<string, Chat>) => void;
  setChatsArchived: (chatIDs: string[], archived: boolean) => any;
  handleNewChatRequested: (...args: any[]) => any;
}) {
  const { setIsProfileSettingsOpen, setIsUnsyncedChatsDialogOpen } = dialogs;
  const {
    chatID,
    chatStoreRef,
    chats,
    hasOpenedInitialChat,
    mountedChatsRef,
    setHasOpenedInitialChat,
  } = chatState;
  const { scheduleSync } = account;
  const startCharacterChat = useCallback(
    async (character: Agent) => {
      const chatData = await chatStoreRef.current.getChatData(chatID);
      if (chatData?.folderID && !chatData.messages?.length) {
        await updateChatFields(chatData.id, {
          character: {
            id: character.id,
            title: character.title,
            avatarURL: character.avatarURL,
          },
          chatParams: null,
          updatedAt: new Date(),
          syncedAt: null,
        });
        openChat({
          id: chatData.id,
          title: chatData.chatTitle,
        });
      } else
        handleNewChatRequested({
          character,
        });
    },
    [chatID, handleNewChatRequested, updateChatFields, openChat],
  );
  useEffect(() => {
    if (chats.length && !hasOpenedInitialChat) {
      setHasOpenedInitialChat(true);
      if (window.location.hash.startsWith("#chat=")) {
        const { chatId } = parseChatHash(window.location.href);
        const matchingChat = chats.find((chat: Chat) => chat.id === chatId);
        if (matchingChat) {
          openChat(matchingChat, undefined, {
            replaceURL: false,
          });
        }
      }
    }
  }, [chats, hasOpenedInitialChat, openChat]);
  const openProfileSettings = useCallback(() => {
    setIsProfileSettingsOpen(true);
  }, []);
  const renameChat = useCallback(
    async (targetChatID: string, chatTitle: string) => {
      const chatController = mountedChatsRef.current[targetChatID];
      if (chatController) {
        chatController?.updateChatTitle(chatTitle);
      } else {
        updateChatFields(targetChatID, {
          chatTitle,
          syncedAt: null,
        });
      }
    },
    [updateChatFields],
  );
  const updateChatTags = useCallback(
    async (targetChatID: string, tags: string[]) => {
      mergeUpdatedChats(
        await chatStoreRef.current.bulkUpdateChatFields({
          [targetChatID]: {
            tags,
            syncedAt: null,
          },
        }),
      );
      scheduleSync();
    },
    [scheduleSync, mergeUpdatedChats],
  );
  const openUnsyncedChatsDialog = useCallback(() => {
    setIsUnsyncedChatsDialogOpen(true);
  }, []);
  const handleProfileClick = useCallback(() => {
    setIsProfileSettingsOpen(true);
  }, []);
  const handleToggleFavorite = useCallback(
    async (chat: Chat) => {
      const id = chat.id;
      mergeUpdatedChats(
        await chatStoreRef.current.bulkUpdateChatFields({
          [id]: {
            favoritedAt: chat.favoritedAt ? null : new Date(),
            syncedAt: null,
          },
        }),
      );
      scheduleSync();
    },
    [scheduleSync, mergeUpdatedChats],
  );
  const unarchiveChat = useCallback(
    async (targetChatID: string) => {
      setChatsArchived([targetChatID], false);
    },
    [setChatsArchived],
  );
  const unarchiveChats = useCallback(
    async (chatIDs: string[]) => {
      setChatsArchived(chatIDs, false);
    },
    [setChatsArchived],
  );
  const archiveChat = useCallback(
    async (targetChatID: string) => {
      setChatsArchived([targetChatID], true);
    },
    [setChatsArchived],
  );
  return {
    startCharacterChat,
    openProfileSettings,
    renameChat,
    updateChatTags,
    openUnsyncedChatsDialog,
    handleProfileClick,
    handleToggleFavorite,
    unarchiveChat,
    unarchiveChats,
    archiveChat,
  };
}
