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
  let [i, r] = React.useState(void 0),
    [l, o] = React.useState(void 0),
    [d] = UserCharactersHook(null),
    [c] = InstalledPluginsHook(null);
  React.useEffect(() => {
    (async () => {
      try {
        let t = await userDataStoreRef.current.getChatData(chatID);
        if (!t) return void r(null);
        if (t.character) {
          let e = [...(systemCharacters || []), ...(d || [])].find(
            (e) => e.id === t.character.id,
          );
          e && (t.character = e);
        }
        r(t);
      } catch (error) {
        r(null);
        console.error(error);
      }
    })();
  }, [chatID, d]);
  React.useEffect(() => {
    null === d ||
      (null !== c &&
        o({
          userCharacters: d,
          installedPlugins: c,
        }));
  }, [d, c]);
  let u = React.useMemo(() => {
    let e = history.state?.search?.trim();
    return i && e && shouldScrollToMessage
      ? findSearchMatchInChat(i, createSearchRegex(e))
      : null;
  }, [i, shouldScrollToMessage]);
  return void 0 === i || void 0 === l
    ? null
    : children({
        preloadChatData: i,
        preloadUserData: l,
        searchTarget: u,
      });
}
