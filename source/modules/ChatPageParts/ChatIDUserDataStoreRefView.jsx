import * as React from "react";
import { UserCharactersHookApi, InstalledPluginsHookApi, ChatStorageSection16 } from "../ChatPage.jsx";
export function ChatIDUserDataStoreRefView({
  chatID,
  children,
  userDataStoreRef,
  systemCharacters,
  shouldScrollToMessage
}) {
  let [i, r] = (0, React.useState)(void 0),
    [l, o] = (0, React.useState)(void 0),
    [d] = (0, UserCharactersHookApi.f)(null),
    [c] = (0, InstalledPluginsHookApi.f)(null);
  (0, React.useEffect)(() => {
    (async () => {
      try {
        let t = await userDataStoreRef.current.getChatData(chatID);
        if (!t) return void r(null);
        if (t.character) {
          let e = [...(systemCharacters || []), ...(d || [])].find(e => e.id === t.character.id);
          e && (t.character = e);
        }
        r(t);
      } catch (error) {
        r(null), console.error(error);
      }
    })();
  }, [chatID, d]), (0, React.useEffect)(() => {
    null === d || null !== c && o({
      userCharacters: d,
      installedPlugins: c
    });
  }, [d, c]);
  let u = (0, React.useMemo)(() => {
    let e = history.state?.search?.trim();
    return i && e && shouldScrollToMessage ? (0, ChatStorageSection16.n)(i, (0, ChatStorageSection16.k)(e)) : null;
  }, [i, shouldScrollToMessage]);
  return void 0 === i || void 0 === l ? null : children({
    preloadChatData: i,
    preloadUserData: l,
    searchTarget: u
  });
}
