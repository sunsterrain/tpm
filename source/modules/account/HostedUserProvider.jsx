import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import JsCookieJsCookie from "js-cookie";
import * as React from "react";
import { ToolboxSection4 as ToolboxSection4Import } from "../Toolbox.jsx";
import { clearAllStorageEntries } from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
var ToolboxSection4 = ToolboxSection4Import;
let u = (0, React.createContext)(),
  l = {
    id: "lkE00_",
  };
function HostedUserProvider({ children }) {
  let c = useServerHostConfig(),
    d = c?.currentUser,
    [f, h] = React.useState(null),
    [p, m] = React.useState(d),
    [y, _] = React.useState(true),
    [v, g] = React.useState(null),
    w = React.useCallback(async () => {
      window.localStorage.clear();
      await clearAllStorageEntries();
    }, []),
    b = React.useCallback(async () => {
      try {
        await fetch("/api/hosted-users/logout", {
          method: "POST",
        });
      } catch {}
      JsCookieJsCookie.remove("org_token");
      JsCookieJsCookie.remove("typingmindcloud_token");
      await w();
      window.location.reload();
    }, [w]),
    S = React.useCallback(async () => {
      _(true);
      g("");
      try {
        let e = await fetch("/api/hosted-users/users/self", {
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (403 === e.status) return void (await b());
        if (e.status >= 400) {
          let t = await e.json();
          g(t.userMessage || l);
          _(false);
          return;
        }
        if (!e.ok) {
          g(l);
          _(false);
          return;
        }
        let t = await e.json();
        m(t);
        return t;
      } catch (error) {
        g(l);
        console.error(error);
      }
      _(false);
      return null;
    }, [b]),
    C = React.useCallback(() => {
      let e = JsCookieJsCookie.get("typingmindcloud_token");
      try {
        let t = (0, ToolboxSection4.f)(e);
        h(t);
      } catch (error) {
        console.error("Failed to decode cloud token", error);
      }
    }, []),
    T = React.useCallback(() => {
      JsCookieJsCookie.remove("typingmindcloud_token");
      h(null);
    }, []);
  MountEffectHook(() => {
    C();
    window.addEventListener("typingmindcloud_token_changed", C);
    return () => {
      window.removeEventListener("typingmindcloud_token_changed", C);
    };
  });
  let E = React.useMemo(
    () => ({
      user: p,
      loading: y,
      loadUser: S,
      logout: b,
      setUser: m,
      cloudTokenPayload: f,
      loadCloudSyncTokenFromCookie: C,
      logoutCloudSyncOnly: T,
      clearAllLocalData: w,
    }),
    [p, y, S, b, m, f, C, T, w],
  );
  return <u.Provider value={E}>{children}</u.Provider>;
}
const useHostedUser = () => React.useContext(u);
export { HostedUserProvider, useHostedUser };
