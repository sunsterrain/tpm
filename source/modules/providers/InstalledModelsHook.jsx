import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import * as React from "react";
import { LocalState } from "../LocalState.jsx";
import { suggestedModelIds, defaultModelId } from "../ChatUtilities.jsx";
import { SETAPP_HOSTED_MODELS, MODEL_CATALOG } from "../ProviderCatalog.jsx";
let useCustomModels = LocalState("useCustomModels"),
  useDefaultModel = LocalState("useDefaultModel"),
  useUserInstalledModelIDs = LocalState("useUserInstalledModelIDs");
const InstalledModelsHook = () => {
  let e = useServerHostConfig(),
    [userInstalledModelIDs, setUserInstalledModelIDs] =
      useUserInstalledModelIDs(suggestedModelIds),
    [defaultModel] = useDefaultModel(defaultModelId),
    [customModels] = useCustomModels([]),
    { systemModels, defaultModel: defaultModel2, installedModelIDs } = e,
    m = e.managed && !e.allowUserAPIKey,
    x = e.managed && e.allowUserAPIKey,
    w = React.useMemo(
      () =>
        m
          ? installedModelIDs.concat(customModels?.map((e) => e.id) || [])
          : x &&
              JSON.stringify(userInstalledModelIDs) ===
                JSON.stringify(suggestedModelIds)
            ? userInstalledModelIDs.concat(
                SETAPP_HOSTED_MODELS.map((e) => e.id),
              )
            : userInstalledModelIDs,
      [m, x, installedModelIDs, userInstalledModelIDs, customModels],
    ),
    g = React.useMemo(() => new Set(w), [w]),
    v = React.useMemo(() => {
      let e = m
          ? (systemModels || []).map((e) => ({
              ...e,
              system: true,
            }))
          : x
            ? SETAPP_HOSTED_MODELS.map((e) => ({
                ...e,
                system: true,
              }))
            : [],
        t = MODEL_CATALOG.concat(e),
        r = Object.fromEntries(t.map((e) => [e.id, e]));
      return (m ? installedModelIDs.map((e) => r[e]).filter((e) => e) : t).sort(
        (e, t) =>
          e.system !== t.system
            ? e.system
              ? -1
              : 1
            : e.new && !t.new
              ? -1
              : 0,
      );
    }, [m, x, installedModelIDs, systemModels]),
    b = React.useMemo(
      () =>
        [...v, ...customModels]
          .map((e) => ({
            ...e,
            installed: g.has(e.id),
          }))
          .sort((e, t) =>
            e.installed !== t.installed
              ? e.installed
                ? -1
                : 1
              : w.indexOf(e.id) - w.indexOf(t.id),
          ),
      [v, customModels, w, g],
    ),
    y = React.useMemo(() => b.filter((e) => g.has(e.id)), [b, g]),
    k = React.useCallback((e) => b.find((t) => t.id === e), [b]),
    j = React.useCallback(() => {
      if (Array.isArray(defaultModel)) {
        let e = defaultModel.find((e) => k(e));
        if (e) return e;
      } else if (k(defaultModel)) return defaultModel;
      return defaultModel2 && k(defaultModel2) ? defaultModel2 : y[0]?.id;
    }, [defaultModel, defaultModel2, k, y]);
  return {
    allModels: b,
    installedModels: y,
    getModelInfo: k,
    getAvailableDefaultModel: j,
    setUserInstalledModelIDs,
  };
};
export { InstalledModelsHook };
