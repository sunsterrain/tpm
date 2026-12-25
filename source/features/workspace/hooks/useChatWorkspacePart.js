import { useCallback, useEffect } from "react";
import { parseChatHash } from "../../chat/history/chatList.js";

export function useChatWorkspacePart({
  updateChatFields,
  openChat,
  recordResultCallback: mergeUpdatedChats,
  setChatsArchived,
  chatID,
  chatStoreRef,
  chats,
  hasOpenedInitialChat,
  handleNewChatRequested,
  mountedChatsRef,
  scheduleSync,
  setHasOpenedInitialChat,
  setIsProfileSettingsOpen,
  setIsUnsyncedChatsDialogOpen,
}) {
  const startCharacterChat = useCallback(
    async (character) => {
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
        const matchingChat = chats.find((chat) => chat.id === chatId);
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
    async (targetChatID, chatTitle) => {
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
  const handleScheduleSync = useCallback(
    async (targetChatID, tags) => {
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
  const updateIsOpen = useCallback(() => {
    setIsUnsyncedChatsDialogOpen(true);
  }, []);
  const handleProfileClick = useCallback(() => {
    setIsProfileSettingsOpen(true);
  }, []);
  const handleToggleFavorite = useCallback(
    async (chat) => {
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
    async (targetChatID) => {
      setChatsArchived([targetChatID], false);
    },
    [setChatsArchived],
  );
  const unarchiveChats = useCallback(
    async (chatIDs) => {
      setChatsArchived(chatIDs, false);
    },
    [setChatsArchived],
  );
  const archiveChat = useCallback(
    async (targetChatID) => {
      setChatsArchived([targetChatID], true);
    },
    [setChatsArchived],
  );
  return {
    startCharacterChat,
    openProfileSettings,
    renameChat,
    handleScheduleSync,
    updateIsOpen,
    handleProfileClick,
    handleToggleFavorite,
    unarchiveChat,
    unarchiveChats,
    archiveChat,
  };
}
