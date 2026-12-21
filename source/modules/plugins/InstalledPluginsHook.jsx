import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { StorageApi as StorageApiImport } from "../Storage.jsx";
import { BuiltInPluginCatalogApi as BuiltInPluginCatalogApiImport } from "../data/BuiltInPluginCatalog.jsx";
import { ChatUtilitiesSection1 as ChatUtilitiesSection1Import } from "../ChatUtilities.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let InstalledPluginsHookApi;
var React = ReactImport;
LocalStateApiImport;
var StorageApi = StorageApiImport,
  BuiltInPluginCatalogApi = BuiltInPluginCatalogApiImport,
  ChatUtilitiesSection1 = ChatUtilitiesSection1Import,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
let s = "TM_useInstalledPlugins",
  a = "update-user-installed-plugins",
  l = (0, ChatUtilitiesApi.q_)();
InstalledPluginsHookApi = {
  f: (e = []) => {
    let [c, d] = (0, React.useState)(e),
      [u, p] = (0, React.useState)(false);
    return (0, React.useEffect)(() => {
      let e = Object.fromEntries(BuiltInPluginCatalogApi.default.map(e => [e.uuid, e])),
        t = () => l(async () => {
          let t = await (0, StorageApi.T)().get(s),
            n = t?.map(t => {
              if ((0, ChatUtilitiesSection1.Z)(t)) return t;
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
    }, []), [c, (0, React.useCallback)(e => l(async () => {
      let t = (await (0, StorageApi.T)().get(s)) || [],
        n = "function" == typeof e ? e(t) : e;
      d(n), await (0, StorageApi.T)().set(s, n), window.dispatchEvent(new Event(a));
    }), []), u];
  }
};
export { InstalledPluginsHookApi };
