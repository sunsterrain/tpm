import { ServerHostConfigContextApi as ServerHostConfigContextApiImport } from "../state/ServerHostConfigContext.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "../ProviderCatalog.jsx";
let InstalledModelsHookApi;
var ServerHostConfigContextApi = ServerHostConfigContextApiImport,
  React = ReactImport,
  LocalStateApi = LocalStateApiImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport,
  ProviderCatalogApi = ProviderCatalogApiImport;
let useCustomModels = (0, LocalStateApi.f)("useCustomModels"),
  useDefaultModel = (0, LocalStateApi.f)("useDefaultModel"),
  useUserInstalledModelIDs = (0, LocalStateApi.f)("useUserInstalledModelIDs");
InstalledModelsHookApi = {
  f: () => {
    let e = (0, ServerHostConfigContextApi.H)(),
      [userInstalledModelIDs, setUserInstalledModelIDs] = useUserInstalledModelIDs(ChatUtilitiesApi.suggestedModelIds),
      [defaultModel] = useDefaultModel(ChatUtilitiesApi.defaultModelId),
      [customModels] = useCustomModels([]),
      {
        systemModels,
        defaultModel: defaultModel2,
        installedModelIDs
      } = e,
      m = e.managed && !e.allowUserAPIKey,
      x = e.managed && e.allowUserAPIKey,
      w = (0, React.useMemo)(() => m ? installedModelIDs.concat(customModels?.map(e => e.id) || []) : x && JSON.stringify(userInstalledModelIDs) === JSON.stringify(ChatUtilitiesApi.suggestedModelIds) ? userInstalledModelIDs.concat(ProviderCatalogApi.M.map(e => e.id)) : userInstalledModelIDs, [m, x, installedModelIDs, userInstalledModelIDs, customModels]),
      g = (0, React.useMemo)(() => new Set(w), [w]),
      v = (0, React.useMemo)(() => {
        let e = m ? (systemModels || []).map(e => ({
            ...e,
            system: true
          })) : x ? ProviderCatalogApi.M.map(e => ({
            ...e,
            system: true
          })) : [],
          t = ProviderCatalogApi.Q.concat(e),
          r = Object.fromEntries(t.map(e => [e.id, e]));
        return (m ? installedModelIDs.map(e => r[e]).filter(e => e) : t).sort((e, t) => e.system !== t.system ? e.system ? -1 : 1 : e.new && !t.new ? -1 : 0);
      }, [m, x, installedModelIDs, systemModels]),
      b = (0, React.useMemo)(() => [...v, ...customModels].map(e => ({
        ...e,
        installed: g.has(e.id)
      })).sort((e, t) => e.installed !== t.installed ? e.installed ? -1 : 1 : w.indexOf(e.id) - w.indexOf(t.id)), [v, customModels, w, g]),
      y = (0, React.useMemo)(() => b.filter(e => g.has(e.id)), [b, g]),
      k = (0, React.useCallback)(e => b.find(t => t.id === e), [b]),
      j = (0, React.useCallback)(() => {
        if (Array.isArray(defaultModel)) {
          let e = defaultModel.find(e => k(e));
          if (e) return e;
        } else if (k(defaultModel)) return defaultModel;
        return defaultModel2 && k(defaultModel2) ? defaultModel2 : y[0]?.id;
      }, [defaultModel, defaultModel2, k, y]);
    return {
      allModels: b,
      installedModels: y,
      getModelInfo: k,
      getAvailableDefaultModel: j,
      setUserInstalledModelIDs
    };
  }
};
export { InstalledModelsHookApi };
