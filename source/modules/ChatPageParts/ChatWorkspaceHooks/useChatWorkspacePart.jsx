import { useCallback, useEffect } from "react";
import { parseChatHash } from "../../ChatUtilities.jsx";
import "../ChatWorkspaceHandlers/exportChats.jsx";
export function useChatWorkspacePart({
  callback11,
  callback21,
  recordResultCallback: callback3,
  recordResultCallback2: callback4,
  chatID,
  chatStoreRef,
  chats,
  flag12,
  handleNewChatRequested,
  ref,
  scheduleSync,
  setFlag12: setFlag,
  setFlag18,
  setIsOpen10: setIsOpen,
}) {
  const value19 = useCallback(
    async (character) => {
      const chatData = await chatStoreRef.current.getChatData(chatID);
      if (chatData?.folderID && !chatData.messages?.length) {
        await callback11(chatData.id, {
          character: {
            id: character.id,
            title: character.title,
            avatarURL: character.avatarURL,
          },
          chatParams: null,
          updatedAt: new Date(),
          syncedAt: null,
        });
        callback21({
          id: chatData.id,
          title: chatData.chatTitle,
        });
      } else
        handleNewChatRequested({
          character,
        });
    },
    [chatID, handleNewChatRequested, callback11, callback21],
  );
  useEffect(() => {
    if (
      chats.length &&
      !flag12 &&
      (setFlag(true), window.location.hash.startsWith("#chat="))
    ) {
      const { chatId } = parseChatHash(window.location.href);
      const found = chats.find((chat) => chat.id === chatId);
      if (found) {
        callback21(found, undefined, {
          replaceURL: false,
        });
      }
    }
  }, [chats, flag12, callback21]);
  const updateFlag = useCallback(() => {
    setFlag18(true);
  }, []);
  const value21 = useCallback(
    async (value, chatTitle) => {
      const value4 = ref.current[value];
      if (value4) {
        value4?.updateChatTitle(chatTitle);
      } else {
        callback11(value, {
          chatTitle,
          syncedAt: null,
        });
      }
    },
    [callback11],
  );
  const handleScheduleSync = useCallback(
    async (value, tags) => {
      callback3(
        await chatStoreRef.current.bulkUpdateChatFields({
          [value]: {
            tags,
            syncedAt: null,
          },
        }),
      );
      scheduleSync();
    },
    [scheduleSync, callback3],
  );
  const updateIsOpen = useCallback(() => {
    setIsOpen(true);
  }, []);
  const updateFlag2 = useCallback(() => {
    setFlag18(true);
  }, []);
  const handleScheduleSync2 = useCallback(
    async (value) => {
      const id = value.id;
      callback3(
        await chatStoreRef.current.bulkUpdateChatFields({
          [id]: {
            favoritedAt: value.favoritedAt ? null : new Date(),
            syncedAt: null,
          },
        }),
      );
      scheduleSync();
    },
    [scheduleSync, callback3],
  );
  const value26 = useCallback(
    async (value) => {
      callback4([value], false);
    },
    [callback4],
  );
  const value27 = useCallback(
    async (value) => {
      callback4(value, false);
    },
    [callback4],
  );
  const value28 = useCallback(
    async (value) => {
      callback4([value], true);
    },
    [callback4],
  );
  return {
    value19,
    value20: updateFlag,
    value21,
    value22: handleScheduleSync,
    value23: updateIsOpen,
    value24: updateFlag2,
    value25: handleScheduleSync2,
    value26,
    value27,
    value28,
  };
}
