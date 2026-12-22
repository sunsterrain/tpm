import * as React from "react";
import {
  parseChatHash,
  shareTypes,
  hasPlanFeature,
  isChatFeatureEnabled,
} from "../../ChatUtilities.jsx";
import { chatWorkspaceCallback5 } from "../ChatWorkspaceHandlers/chatWorkspaceCallback5.jsx";
export function useChatWorkspacePart({
  callback11,
  callback21,
  callback3,
  callback4,
  chatID,
  chatStoreRef,
  chats,
  flag12,
  handleNewChatRequested,
  ref,
  scheduleSync,
  setFlag12,
  setFlag18,
  setIsOpen10,
}) {
  let value19 = React.useCallback(
    async (value) => {
      let value3 = await chatStoreRef.current.getChatData(chatID);
      if (value3?.folderID && !value3.messages?.length) {
        await callback11(value3.id, {
          character: {
            id: value.id,
            title: value.title,
            avatarURL: value.avatarURL,
          },
          chatParams: null,
          updatedAt: new Date(),
          syncedAt: null,
        });
        callback21({
          id: value3.id,
          title: value3.chatTitle,
        });
      } else
        handleNewChatRequested({
          character: value,
        });
    },
    [chatID, handleNewChatRequested, callback11, callback21],
  );
  React.useEffect(() => {
    if (
      chats.length &&
      !flag12 &&
      (setFlag12(true), window.location.hash.startsWith("#chat="))
    ) {
      let { chatId } = parseChatHash(window.location.href),
        found = chats.find((chat) => chat.id === chatId);
      found &&
        callback21(found, undefined, {
          replaceURL: false,
        });
    }
  }, [chats, flag12, callback21]);
  let value20 = React.useCallback(() => {
    setFlag18(true);
  }, []);
  let value21 = React.useCallback(
    async (value, value3) => {
      let value4 = ref.current[value];
      value4
        ? value4?.updateChatTitle(value3)
        : callback11(value, {
            chatTitle: value3,
            syncedAt: null,
          });
    },
    [callback11],
  );
  let value22 = React.useCallback(
    async (value, value3) => {
      callback3(
        await chatStoreRef.current.bulkUpdateChatFields({
          [value]: {
            tags: value3,
            syncedAt: null,
          },
        }),
      );
      scheduleSync();
    },
    [scheduleSync, callback3],
  );
  let value23 = React.useCallback(() => {
    setIsOpen10(true);
  }, []);
  let value24 = React.useCallback(() => {
    setFlag18(true);
  }, []);
  let value25 = React.useCallback(
    async (value) => {
      let id = value.id;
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
  let value26 = React.useCallback(
    async (value) => {
      callback4([value], false);
    },
    [callback4],
  );
  let value27 = React.useCallback(
    async (value) => {
      callback4(value, false);
    },
    [callback4],
  );
  let value28 = React.useCallback(
    async (value) => {
      callback4([value], true);
    },
    [callback4],
  );
  return {
    value19,
    value20,
    value21,
    value22,
    value23,
    value24,
    value25,
    value26,
    value27,
    value28,
  };
}
