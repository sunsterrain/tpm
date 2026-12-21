import * as React from "react";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { Storage_T } from "../Storage.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { Z as ChatUtilities_Z } from "../ChatUtilities.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { createSerialQueue } from "../ChatUtilities.jsx";
LocalStateApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let s = "TM_useInstalledPlugins",
  a = "update-user-installed-plugins",
  l = createSerialQueue();
const InstalledPluginsHook_f = (e = []) => {
  let [c, d] = React.useState(e),
    [u, p] = React.useState(false);
  return React.useEffect(() => {
    let e = Object.fromEntries(BuiltInPluginCatalog.map(e => [e.uuid, e])),
      t = () => l(async () => {
        let t = await Storage_T().get(s),
          n = t?.map(t => {
            if (ChatUtilities_Z(t)) return t;
            let r = e[t.sourceUUID || t.uuid];
            return r ? {
              ...t,
              ...r,
              uuid: t.uuid,
              createdAt: t.createdAt
            } : t;
          }) || [];
        d(e => (0, ChatUtilitiesApi.aj)(e, n) ? e : n), p(true);
      });
    return t(), window.addEventListener(a, t), () => {
      window.removeEventListener(a, t);
    };
  }, []), [c, React.useCallback(e => l(async () => {
    let t = (await Storage_T().get(s)) || [],
      n = "function" == typeof e ? e(t) : e;
    d(n), await Storage_T().set(s, n), window.dispatchEvent(new Event(a));
  }), []), u];
};
export { InstalledPluginsHook_f };
