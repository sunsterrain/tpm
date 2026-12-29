import type { Model } from "../../shared/types";
import type { CustomModel } from "../../shared/types";
import { useServerHostConfig } from "../../services/api/serverHostConfig.ts";
import { useCallback, useMemo } from "react";
import { suggestedModelIds, defaultModelId } from "./modelDefaults.ts";
import { MODEL_CATALOG } from "../providers/providerCatalogConstants.ts";
import { SETAPP_HOSTED_MODELS } from "../providers/ProviderCatalog.ts";
import { useCustomModels, useDefaultModel, useUserInstalledModelIDs } from "./modelPreferences.ts";

export const useInstalledModels = () => {
  const serverHostConfig = useServerHostConfig();
  const [userInstalledModelIDs, setUserInstalledModelIDs] =
    useUserInstalledModelIDs(suggestedModelIds);
  const [defaultModel] = useDefaultModel(defaultModelId);
  const [customModels] = useCustomModels([]);
  const { systemModels, defaultModel: hostDefaultModel, installedModelIDs } = serverHostConfig;
  const isFullyManaged = serverHostConfig!.managed && !serverHostConfig!.allowUserAPIKey;
  const allowsOwnKeys = serverHostConfig!.managed && serverHostConfig!.allowUserAPIKey;
  const availableModelIDs = useMemo(
    () =>
      isFullyManaged
        ? installedModelIDs.concat(
            customModels?.map((customModel: CustomModel) => customModel.id) || [],
          )
        : allowsOwnKeys &&
            JSON.stringify(userInstalledModelIDs) === JSON.stringify(suggestedModelIds)
          ? userInstalledModelIDs.concat(SETAPP_HOSTED_MODELS.map((item) => item.id))
          : userInstalledModelIDs,
    [isFullyManaged, allowsOwnKeys, installedModelIDs, userInstalledModelIDs, customModels],
  );
  const availableModelIDSet = useMemo(() => new Set(availableModelIDs), [availableModelIDs]);
  const items = useMemo(() => {
    const organizationModels = isFullyManaged
      ? (systemModels || []).map((systemModel: any) => ({
          ...systemModel,
          system: true,
        }))
      : allowsOwnKeys
        ? SETAPP_HOSTED_MODELS.map((item) => ({
            ...item,
            system: true,
          }))
        : [];
    const combined = MODEL_CATALOG.concat(organizationModels);
    const modelsByID = Object.fromEntries(combined.map((item) => [item.id, item]));
    return (
      isFullyManaged
        ? installedModelIDs
            .map((installedModelID: string) => modelsByID[installedModelID])
            .filter((item: any) => item)
        : combined
    ).sort((left: any, right: any) =>
      left.system !== right.system ? (left.system ? -1 : 1) : left.new && !right.new ? -1 : 0,
    );
  }, [isFullyManaged, allowsOwnKeys, installedModelIDs, systemModels]);
  const allModels = useMemo(
    (): Model[] =>
      [...items, ...customModels]
        .map((item) => ({
          ...item,
          installed: availableModelIDSet.has(item.id),
        }))
        .sort((left, right) =>
          left.installed !== right.installed
            ? left.installed
              ? -1
              : 1
            : availableModelIDs.indexOf(left.id) - availableModelIDs.indexOf(right.id),
        ),
    [items, customModels, availableModelIDs, availableModelIDSet],
  );
  const installedModels = useMemo(
    () => allModels.filter((model) => availableModelIDSet.has(model.id)),
    [allModels, availableModelIDSet],
  );
  const getModelInfo = useCallback(
    (defaultModel: string) => allModels.find((model) => model.id === defaultModel),
    [allModels],
  );
  const getAvailableDefaultModel = useCallback(() => {
    if (Array.isArray(defaultModel)) {
      const firstAvailableModel = defaultModel.find((item) => getModelInfo(item));
      if (firstAvailableModel) return firstAvailableModel;
    } else if (getModelInfo(defaultModel)) return defaultModel;
    return hostDefaultModel && getModelInfo(hostDefaultModel)
      ? hostDefaultModel
      : installedModels[0]?.id;
  }, [defaultModel, hostDefaultModel, getModelInfo, installedModels]);
  return {
    allModels,
    installedModels,
    getModelInfo,
    getAvailableDefaultModel,
    setUserInstalledModelIDs,
  };
};
