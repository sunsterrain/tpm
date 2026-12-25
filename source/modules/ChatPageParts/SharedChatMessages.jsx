import { useEffect, useMemo, useState } from "react";
import "../ChatPage.jsx";
import { findSearchMatchInChat, createSearchRegex } from "../ChatStorage.jsx";
import { useInstalledPlugins } from "../plugins/InstalledPluginsHook.jsx";
import { useUserCharacters } from "../agents/UserCharactersHook.jsx";
export function SharedChatMessages({
  chatID,
  children,
  userDataStoreRef,
  systemCharacters,
  shouldScrollToMessage,
}) {
  const [state, setState] = useState(undefined);
  const [preloadUserData, setPreloadUserData] = useState(undefined);
  const [userCharacters] = useUserCharacters(null);
  const [installedPlugins] = useInstalledPlugins(null);
  useEffect(() => {
    (async () => {
      try {
        const chatData = await userDataStoreRef.current.getChatData(chatID);
        if (!chatData) {
          setState(null);
          return;
        }
        if (chatData.character) {
          const found = [
            ...(systemCharacters || []),
            ...(userCharacters || []),
          ].find((item) => item.id === chatData.character.id);
          if (found) {
            chatData.character = found;
          }
        }
        setState(chatData);
      } catch (error) {
        setState(null);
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
    return state && trimmed && shouldScrollToMessage
      ? findSearchMatchInChat(state, createSearchRegex(trimmed))
      : null;
  }, [state, shouldScrollToMessage]);
  return state === undefined || preloadUserData === undefined
    ? null
    : children({
        preloadChatData: state,
        preloadUserData,
        searchTarget,
      });
}
