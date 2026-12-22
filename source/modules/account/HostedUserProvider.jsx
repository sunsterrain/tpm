import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import JsCookieJsCookie from "js-cookie";
import * as React from "react";
import { createContext } from "react";
import { ToolboxSection4 as ToolboxSection4Import } from "../Toolbox.jsx";
import { clearAllStorageEntries } from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
var ToolboxSection4 = ToolboxSection4Import;
let value = createContext(),
  messageLkE00_ = {
    id: "lkE00_",
  };
function HostedUserProvider({ children }) {
  let serverHostConfig = useServerHostConfig(),
    currentUser = serverHostConfig?.currentUser,
    [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(currentUser),
    [flag, setFlag] = React.useState(true),
    [state3, setState3] = React.useState(null),
    callback = React.useCallback(async () => {
      window.localStorage.clear();
      await clearAllStorageEntries();
    }, []),
    callback2 = React.useCallback(async () => {
      try {
        await fetch("/api/hosted-users/logout", {
          method: "POST",
        });
      } catch {}
      JsCookieJsCookie.remove("org_token");
      JsCookieJsCookie.remove("typingmindcloud_token");
      await callback();
      window.location.reload();
    }, [callback]),
    value2 = React.useCallback(async () => {
      setFlag(true);
      setState3("");
      try {
        let response = await fetch("/api/hosted-users/users/self", {
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (response.status === 403) return void (await callback2());
        if (response.status >= 400) {
          let data = await response.json();
          setState3(data.userMessage || messageLkE00_);
          setFlag(false);
          return;
        }
        if (!response.ok) {
          setState3(messageLkE00_);
          setFlag(false);
          return;
        }
        let data2 = await response.json();
        setState2(data2);
        return data2;
      } catch (error) {
        setState3(messageLkE00_);
        console.error(error);
      }
      setFlag(false);
      return null;
    }, [callback2]),
    handleTypingmindcloud_token_changed = React.useCallback(() => {
      let value3 = JsCookieJsCookie.get("typingmindcloud_token");
      try {
        let state4 = (0, ToolboxSection4.f)(value3);
        setState(state4);
      } catch (error) {
        console.error("Failed to decode cloud token", error);
      }
    }, []),
    value4 = React.useCallback(() => {
      JsCookieJsCookie.remove("typingmindcloud_token");
      setState(null);
    }, []);
  MountEffectHook(() => {
    handleTypingmindcloud_token_changed();
    window.addEventListener(
      "typingmindcloud_token_changed",
      handleTypingmindcloud_token_changed,
    );
    return () => {
      window.removeEventListener(
        "typingmindcloud_token_changed",
        handleTypingmindcloud_token_changed,
      );
    };
  });
  let value5 = React.useMemo(
    () => ({
      user: state2,
      loading: flag,
      loadUser: value2,
      logout: callback2,
      setUser: setState2,
      cloudTokenPayload: state,
      loadCloudSyncTokenFromCookie: handleTypingmindcloud_token_changed,
      logoutCloudSyncOnly: value4,
      clearAllLocalData: callback,
    }),
    [
      state2,
      flag,
      value2,
      callback2,
      setState2,
      state,
      handleTypingmindcloud_token_changed,
      value4,
      callback,
    ],
  );
  return <value.Provider value={value5}>{children}</value.Provider>;
}
const useHostedUser = () => React.useContext(value);
export { HostedUserProvider, useHostedUser };
