import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { useCallback, useMemo } from "react";
import { createPersistedState } from "../LocalState.jsx";
import { suggestedModelIds, defaultModelId } from "../ChatUtilities.jsx";
import { SETAPP_HOSTED_MODELS, MODEL_CATALOG } from "../ProviderCatalog.jsx";
const useCustomModels = createPersistedState("useCustomModels");
const useDefaultModel = createPersistedState("useDefaultModel");
const useUserInstalledModelIDs = createPersistedState(
  "useUserInstalledModelIDs",
);
const useInstalledModels = () => {
  const serverHostConfig = useServerHostConfig();
  const [userInstalledModelIDs, setUserInstalledModelIDs] =
    useUserInstalledModelIDs(suggestedModelIds);
  const [defaultModel] = useDefaultModel(defaultModelId);
  const [customModels] = useCustomModels([]);
  const {
    systemModels,
    defaultModel: defaultModel2,
    installedModelIDs,
  } = serverHostConfig;
  const managed = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
  const managed2 = serverHostConfig.managed && serverHostConfig.allowUserAPIKey;
  const getInstalledModelIDs = useMemo(
    () =>
      managed
        ? installedModelIDs.concat(
            customModels?.map((customModel) => customModel.id) || [],
          )
        : managed2 &&
            JSON.stringify(userInstalledModelIDs) ===
              JSON.stringify(suggestedModelIds)
          ? userInstalledModelIDs.concat(
              SETAPP_HOSTED_MODELS.map((item) => item.id),
            )
          : userInstalledModelIDs,
    [managed, managed2, installedModelIDs, userInstalledModelIDs, customModels],
  );
  const getGetInstalledModelIDSet = useMemo(
    () => new Set(getInstalledModelIDs),
    [getInstalledModelIDs],
  );
  const items = useMemo(() => {
    const organizationModels = managed
      ? (systemModels || []).map((systemModel) => ({
          ...systemModel,
          system: true,
        }))
      : managed2
        ? SETAPP_HOSTED_MODELS.map((item) => ({
            ...item,
            system: true,
          }))
        : [];
    const combined = MODEL_CATALOG.concat(organizationModels);
    const modelsByID = Object.fromEntries(
      combined.map((item) => [item.id, item]),
    );
    return (
      managed
        ? installedModelIDs
            .map((installedModelID) => modelsByID[installedModelID])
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
  }, [managed, managed2, installedModelIDs, systemModels]);
  const allModels = useMemo(
    () =>
      [...items, ...customModels]
        .map((item) => ({
          ...item,
          installed: getGetInstalledModelIDSet.has(item.id),
        }))
        .sort((left, right) =>
          left.installed !== right.installed
            ? left.installed
              ? -1
              : 1
            : getInstalledModelIDs.indexOf(left.id) -
              getInstalledModelIDs.indexOf(right.id),
        ),
    [items, customModels, getInstalledModelIDs, getGetInstalledModelIDSet],
  );
  const installedModels = useMemo(
    () => allModels.filter((model) => getGetInstalledModelIDSet.has(model.id)),
    [allModels, getGetInstalledModelIDSet],
  );
  const getModelInfo = useCallback(
    (defaultModel) => allModels.find((model) => model.id === defaultModel),
    [allModels],
  );
  const getAvailableDefaultModel = useCallback(() => {
    if (Array.isArray(defaultModel)) {
      const found = defaultModel.find((item) => getModelInfo(item));
      if (found) return found;
    } else if (getModelInfo(defaultModel)) return defaultModel;
    return defaultModel2 && getModelInfo(defaultModel2)
      ? defaultModel2
      : installedModels[0]?.id;
  }, [defaultModel, defaultModel2, getModelInfo, installedModels]);
  return {
    allModels,
    installedModels,
    getModelInfo,
    getAvailableDefaultModel,
    setUserInstalledModelIDs,
  };
};
export { useInstalledModels };
