import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { MountEffectHookApi as MountEffectHookApiImport } from "../ui/MountEffectHook.jsx";
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ToolboxSection4 as ToolboxSection4Import } from "../Toolbox.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ServerHostConfigContextApi as ServerHostConfigContextApiImport } from "../state/ServerHostConfigContext.jsx";
let HostedUserProviderApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  MountEffectHookApi = MountEffectHookApiImport,
  JsCookie = JsCookieImport,
  React = ReactImport,
  ToolboxSection4 = ToolboxSection4Import,
  ChatUtilitiesApi = ChatUtilitiesApiImport,
  ServerHostConfigContextApi = ServerHostConfigContextApiImport;
let u = (0, React.createContext)(),
  l = {
    id: "lkE00_"
  };
HostedUserProviderApi = {
  U: function ({
    children
  }) {
    let c = (0, ServerHostConfigContextApi.H)(),
      d = c?.currentUser,
      [f, h] = (0, React.useState)(null),
      [p, m] = (0, React.useState)(d),
      [y, _] = (0, React.useState)(true),
      [v, g] = (0, React.useState)(null),
      w = (0, React.useCallback)(async () => {
        window.localStorage.clear(), await (0, ChatUtilitiesApi.ff)();
      }, []),
      b = (0, React.useCallback)(async () => {
        try {
          await fetch("/api/hosted-users/logout", {
            method: "POST"
          });
        } catch {}
        JsCookie.f.remove("org_token"), JsCookie.f.remove("typingmindcloud_token"), await w(), window.location.reload();
      }, [w]),
      S = (0, React.useCallback)(async () => {
        _(true), g("");
        try {
          let e = await fetch("/api/hosted-users/users/self", {
            headers: {
              "Content-Type": "application/json"
            }
          });
          if (403 === e.status) return void (await b());
          if (e.status >= 400) {
            let t = await e.json();
            g(t.userMessage || l), _(false);
            return;
          }
          if (!e.ok) {
            g(l), _(false);
            return;
          }
          let t = await e.json();
          return m(t), t;
        } catch (error) {
          g(l), console.error(error);
        }
        return _(false), null;
      }, [b]),
      C = (0, React.useCallback)(() => {
        let e = JsCookie.f.get("typingmindcloud_token");
        try {
          let t = (0, ToolboxSection4.f)(e);
          h(t);
        } catch (error) {
          console.error("Failed to decode cloud token", error);
        }
      }, []),
      T = (0, React.useCallback)(() => {
        JsCookie.f.remove("typingmindcloud_token"), h(null);
      }, []);
    (0, MountEffectHook)(() => (C(), window.addEventListener("typingmindcloud_token_changed", C), () => {
      window.removeEventListener("typingmindcloud_token_changed", C);
    }));
    let E = (0, React.useMemo)(() => ({
      user: p,
      loading: y,
      loadUser: S,
      logout: b,
      setUser: m,
      cloudTokenPayload: f,
      loadCloudSyncTokenFromCookie: C,
      logoutCloudSyncOnly: T,
      clearAllLocalData: w
    }), [p, y, S, b, m, f, C, T, w]);
    return <u.Provider value={E}>{children}</u.Provider>;
  },
  y: () => (0, React.useContext)(u)
};
export { HostedUserProviderApi };
