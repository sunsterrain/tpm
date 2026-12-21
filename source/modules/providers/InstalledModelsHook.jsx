import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import * as React from "react";
import { LocalState } from "../LocalState.jsx";
import { suggestedModelIds, defaultModelId } from "../ChatUtilities.jsx";
import { SETAPP_HOSTED_MODELS, MODEL_CATALOG } from "../ProviderCatalog.jsx";
let useCustomModels = LocalState("useCustomModels"),
  useDefaultModel = LocalState("useDefaultModel"),
  useUserInstalledModelIDs = LocalState("useUserInstalledModelIDs");
const InstalledModelsHook = () => {
  let serverHostConfig = useServerHostConfig(),
    [userInstalledModelIDs, setUserInstalledModelIDs] =
      useUserInstalledModelIDs(suggestedModelIds),
    [defaultModel] = useDefaultModel(defaultModelId),
    [customModels] = useCustomModels([]),
    {
      systemModels,
      defaultModel: defaultModel2,
      installedModelIDs,
    } = serverHostConfig,
    managed = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey,
    managed2 = serverHostConfig.managed && serverHostConfig.allowUserAPIKey,
    value = React.useMemo(
      () =>
        managed
          ? installedModelIDs.concat(
              customModels?.map((value2) => value2.id) || [],
            )
          : managed2 &&
              JSON.stringify(userInstalledModelIDs) ===
                JSON.stringify(suggestedModelIds)
            ? userInstalledModelIDs.concat(
                SETAPP_HOSTED_MODELS.map((item) => item.id),
              )
            : userInstalledModelIDs,
      [
        managed,
        managed2,
        installedModelIDs,
        userInstalledModelIDs,
        customModels,
      ],
    ),
    value3 = React.useMemo(() => new Set(value), [value]),
    items = React.useMemo(() => {
      let items2 = managed
          ? (systemModels || []).map((item) => ({
              ...item,
              system: true,
            }))
          : managed2
            ? SETAPP_HOSTED_MODELS.map((item) => ({
                ...item,
                system: true,
              }))
            : [],
        combined = MODEL_CATALOG.concat(items2),
        value2 = Object.fromEntries(combined.map((item) => [item.id, item]));
      return (
        managed
          ? installedModelIDs
              .map((installedModelID) => value2[installedModelID])
              .filter((item) => item)
          : combined
      ).sort((left, right) =>
        left.system !== right.system
          ? left.system
            ? -1
            : 1
          : left.new && !right.new
            ? -1
            : 0,
      );
    }, [managed, managed2, installedModelIDs, systemModels]),
    items3 = React.useMemo(
      () =>
        [...items, ...customModels]
          .map((item) => ({
            ...item,
            installed: value3.has(item.id),
          }))
          .sort((left, right) =>
            left.installed !== right.installed
              ? left.installed
                ? -1
                : 1
              : value.indexOf(left.id) - value.indexOf(right.id),
          ),
      [items, customModels, value, value3],
    ),
    value4 = React.useMemo(
      () => items3.filter((item) => value3.has(item.id)),
      [items3, value3],
    ),
    callback = React.useCallback(
      (value2) => items3.find((item) => item.id === value2),
      [items3],
    ),
    value5 = React.useCallback(() => {
      if (Array.isArray(defaultModel)) {
        let found = defaultModel.find((item) => callback(item));
        if (found) return found;
      } else if (callback(defaultModel)) return defaultModel;
      return defaultModel2 && callback(defaultModel2)
        ? defaultModel2
        : value4[0]?.id;
    }, [defaultModel, defaultModel2, callback, value4]);
  return {
    allModels: items3,
    installedModels: value4,
    getModelInfo: callback,
    getAvailableDefaultModel: value5,
    setUserInstalledModelIDs,
  };
};
export { InstalledModelsHook };
