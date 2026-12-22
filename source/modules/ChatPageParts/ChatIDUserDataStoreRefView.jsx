import * as React from "react";
import "../ChatPage.jsx";
import { findSearchMatchInChat, createSearchRegex } from "../ChatStorage.jsx";
import { InstalledPluginsHook } from "../plugins/InstalledPluginsHook.jsx";
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
export function ChatIDUserDataStoreRefView({
  chatID,
  children,
  userDataStoreRef,
  systemCharacters,
  shouldScrollToMessage,
}) {
  let [state, setState] = React.useState(undefined),
    [state2, setState2] = React.useState(undefined),
    [value] = UserCharactersHook(null),
    [value2] = InstalledPluginsHook(null);
  React.useEffect(() => {
    (async () => {
      try {
        let state3 = await userDataStoreRef.current.getChatData(chatID);
        if (!state3) return void setState(null);
        if (state3.character) {
          let found = [...(systemCharacters || []), ...(value || [])].find(
            (item) => item.id === state3.character.id,
          );
          found && (state3.character = found);
        }
        setState(state3);
      } catch (error) {
        setState(null);
        console.error(error);
      }
    })();
  }, [chatID, value]);
  React.useEffect(() => {
    value === null ||
      (value2 !== null &&
        setState2({
          userCharacters: value,
          installedPlugins: value2,
        }));
  }, [value, value2]);
  let value3 = React.useMemo(() => {
    let trimmed = history.state?.search?.trim();
    return state && trimmed && shouldScrollToMessage
      ? findSearchMatchInChat(state, createSearchRegex(trimmed))
      : null;
  }, [state, shouldScrollToMessage]);
  return state === undefined || state2 === undefined
    ? null
    : children({
        preloadChatData: state,
        preloadUserData: state2,
        searchTarget: value3,
      });
}
