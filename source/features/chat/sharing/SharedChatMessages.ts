import type { Chat, Agent } from "../../../shared/types";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { LoadedChat } from "../composer/chatPage.ts";
import { createSearchRegex } from "../../../services/storage/chatStorageHelpers.ts";
import { findSearchMatchInChat } from "../../../services/storage/ChatStorage.ts";
import { useInstalledPlugins } from "../../plugins/useInstalledPlugins.ts";
import { useUserCharacters } from "../../agents/useUserCharacters.ts";

export function SharedChatMessages({
  chatID,
  children,
  userDataStoreRef,
  systemCharacters,
  shouldScrollToMessage,
}: {
  chatID: string;
  children: (loadedChat: LoadedChat) => ReactNode;
  userDataStoreRef: { current: any };
  systemCharacters: Agent[];
  shouldScrollToMessage: string;
}) {
  const [preloadChatData, setPreloadChatData] = useState<Chat | null | undefined>(undefined);
  const [preloadUserData, setPreloadUserData] = useState<
    { userCharacters: any[]; installedPlugins: any[] } | null | undefined
  >(undefined);
  const [userCharacters] = useUserCharacters(null);
  const [installedPlugins] = useInstalledPlugins(null);
  useEffect(() => {
    (async () => {
      try {
        const chatData = await userDataStoreRef.current.getChatData(chatID);
        if (!chatData) {
          setPreloadChatData(null);
          return;
        }
        if (chatData.character) {
          const sharedAgent = [...(systemCharacters || []), ...(userCharacters || [])].find(
            (item) => item.id === chatData.character.id,
          );
          if (sharedAgent) {
            chatData.character = sharedAgent;
          }
        }
        setPreloadChatData(chatData);
      } catch (error) {
        setPreloadChatData(null);
        console.error(error);
      }
    })();
  }, [chatID, userCharacters]);
  useEffect(() => {
    if (userCharacters !== null && installedPlugins !== null) {
      setPreloadUserData({
        userCharacters,
        installedPlugins,
      });
    }
  }, [userCharacters, installedPlugins]);
  const searchTarget = useMemo(() => {
    const trimmed = history.state?.search?.trim();
    return preloadChatData && trimmed && shouldScrollToMessage
      ? findSearchMatchInChat(preloadChatData, createSearchRegex(trimmed))
      : null;
  }, [preloadChatData, shouldScrollToMessage]);
  return preloadChatData === undefined || preloadUserData === undefined
    ? null
    : children({
        preloadChatData,
        preloadUserData,
        searchTarget,
      });
}
