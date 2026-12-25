import { useCallback, useEffect } from "react";
import { parseChatHash } from "../../ChatUtilities.jsx";
import "../ChatWorkspaceHandlers/exportChats.jsx";
export function useChatWorkspacePart({
  callback11: updateChatFields,
  callback21: openChat,
  recordResultCallback: mergeUpdatedChats,
  recordResultCallback2: setChatsArchived,
  chatID,
  chatStoreRef,
  chats,
  flag12: hasOpenedInitialChat,
  handleNewChatRequested,
  ref,
  scheduleSync,
  setFlag12: setFlag,
  setFlag18,
  setIsOpen10: setIsOpen,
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
    if (
      chats.length &&
      !hasOpenedInitialChat &&
      (setFlag(true), window.location.hash.startsWith("#chat="))
    ) {
      const { chatId } = parseChatHash(window.location.href);
      const found = chats.find((chat) => chat.id === chatId);
      if (found) {
        openChat(found, undefined, {
          replaceURL: false,
        });
      }
    }
  }, [chats, hasOpenedInitialChat, openChat]);
  const updateFlag = useCallback(() => {
    setFlag18(true);
  }, []);
  const renameChat = useCallback(
    async (targetChatID, chatTitle) => {
      const chatController = ref.current[targetChatID];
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
    setIsOpen(true);
  }, []);
  const updateFlag2 = useCallback(() => {
    setFlag18(true);
  }, []);
  const handleScheduleSync2 = useCallback(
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
    value19: startCharacterChat,
    value20: updateFlag,
    value21: renameChat,
    value22: handleScheduleSync,
    value23: updateIsOpen,
    value24: updateFlag2,
    value25: handleScheduleSync2,
    value26: unarchiveChat,
    value27: unarchiveChats,
    value28: archiveChat,
  };
}
