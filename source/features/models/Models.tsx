import { ModelsTabContent } from "./ModelsTabContent.tsx";
import { i18n } from "@lingui/core";
import { useMemo, useState } from "react";
import { defaultModelId } from "./modelDefaults.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useInstalledModels } from "./useInstalledModels.ts";
import {
  CUSTOM_PROVIDER,
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  testProviderConnection,
} from "../providers/ProviderCatalog.ts";
import { useProviders } from "../providers/useProviders.ts";
import { useGenerator } from "../chat/generation/useGenerator.ts";
import { ModelParameterOverrides } from "./ModelParameterOverrides.tsx";
import { useCustomModels, useModelsSettings, useDefaultModel } from "./modelPreferences.ts";
import { useProviderSettings } from "../providers/providerPreferences.ts";
import type { Model, PluginSettingDefinition } from "../../shared/types";

function ModelInfoView({ modelInfo }: { modelInfo?: Model }) {
  const id = modelInfo!.id;
  const [modelsSettings, setModelsSettings] = useModelsSettings({});
  const modelSettings = modelsSettings?.[id];
  return (
    <ModelParameterOverrides
      modelInfo={modelInfo}
      modelSettings={modelSettings}
      onUpdate={(event) => {
        setModelsSettings((previousModelsSettings) => ({
          ...previousModelsSettings,
          [id]: {
            ...previousModelsSettings?.[id],
            ...event,
          },
        }));
      }}
      key={id}
    />
  );
}

interface HandlePatchSettingsInput {
  providerID?: string;
  settings?: PluginSettingDefinition[];
  shouldTest?: boolean;
}

function Models({}: {}) {
  const serverHostConfig = useChatRuntimeContext().serverHostConfig;
  const managed =
    serverHostConfig.managed && serverHostConfig.externalAuthConfig?.type !== "setapp";
  const {
    allModels,
    installedModels,
    setUserInstalledModelIDs,
    getAvailableDefaultModel,
    getModelInfo,
  } = useInstalledModels();
  const {
    providers,
    getProviderInfoByID,
    checkProviderConfigured,
    getProviderSettingsByID,
    getProviderWithSettingsByID,
  } = useProviders();
  const { createGenerator } = useGenerator();
  const tabList = useMemo(() => {
    const items = [
      {
        id: "model-list",
        label: i18n._({
          id: "__nm2_" /* Models */,
        }),
      },
    ];
    if (!managed) {
      items.push({
        id: "api-keys",
        label: i18n._({
          id: "5h8ooz" /* API keys */,
        }),
      });
    }
    items.push({
      id: "global-settings",
      label: i18n._({
        id: "qENI8q" /* Global settings */,
      }),
    });
    return items;
  }, [managed]);
  const [providerSettings, setProviderSettings] = useProviderSettings({});
  const [selectedProviderID, setSelectedProviderID] = useState("all");
  const [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  const [modelsSettings, setModelsSettings] = useModelsSettings({});
  const availableDefaultModel = useMemo(
    () => getAvailableDefaultModel(),
    [getAvailableDefaultModel],
  );
  const [selectedModelID, setSelectedModelID] = useState(availableDefaultModel);
  const [customModels, setCustomModels] = useCustomModels([]);
  const [isAddModelDialogOpen, setIsAddModelDialogOpen] = useState(false);
  const [customModel, setCustomModel] = useState<any>(null);
  const [selectedTab, setSelectedTab] = useState(tabList[0]);
  const areCustomModelsEnabled = isChatFeatureEnabled(
    "customModels",
    serverHostConfig.chatFeatures,
  );
  const canEditModelParameters = isChatFeatureEnabled(
    "modelParametersSettings",
    serverHostConfig.chatFeatures,
  );
  const enforceDefaultModel = !!serverHostConfig?.useDefaultModelSettings;
  const modelIDsWithCustomParams = Object.entries(modelsSettings)
    .filter(([key, modelsSetting]) => modelsSetting?.overrideGlobalParams)
    .map(([modelID]) => modelID);
  const modelsByProvider = useMemo(() => {
    const matchingModels = allModels.filter((model) => !model.deprecated || model.installed);
    const countsByProvider = matchingModels.reduce((accumulator: Record<string, Model[]>, item) => {
      const providerID =
        item.providerID && getProviderInfoByID(item.providerID)
          ? item.providerID
          : CUSTOM_PROVIDER.id;
      if (!accumulator[providerID]) {
        accumulator[providerID] = [];
      }
      accumulator[providerID].push(item);
      return accumulator;
    }, {});
    countsByProvider.all = matchingModels;
    return countsByProvider;
  }, [allModels, getProviderInfoByID]);
  const modelsCountByProviderID = useMemo(
    () =>
      Object.fromEntries(Object.entries(modelsByProvider).map(([key, list]) => [key, list.length])),
    [modelsByProvider],
  );
  const installedModelsCountByProviderID = useMemo(() => {
    const countsByProvider = installedModels.reduce(
      (accumulator: Record<string, number>, installedModel) => {
        const providerID =
          installedModel.providerID && getProviderInfoByID(installedModel.providerID)
            ? installedModel.providerID
            : CUSTOM_PROVIDER.id;
        accumulator[providerID] = (accumulator[providerID] || 0) + 1;
        return accumulator;
      },
      {},
    );
    countsByProvider.all = installedModels.length;
    return countsByProvider;
  }, [installedModels, getProviderInfoByID]);
  const getProviders = useMemo(
    () =>
      managed ? providers.filter((provider) => modelsByProvider[provider.id]?.length) : providers,
    [managed, providers, modelsByProvider],
  );
  const handleTestSettings = async ({
    providerID,
    settings = {},
  }: {
    providerID: string | undefined;
    settings?: Record<string, any>;
  }) => {
    const providerInfoByID = getProviderInfoByID(providerID!);
    const providerEndpoints = resolveProviderEndpoints({
      providerInfo: providerInfoByID,
      settingValues: getDefaultProviderSettings({
        settingDefinitions: providerInfoByID.settingDefinitions,
        settingsValues: {
          ...(getProviderSettingsByID(providerID!) || {}),
          ...settings,
        },
      }),
    });
    const generator = createGenerator({
      getProviderWithSettingsByID: (connectionProviderID) =>
        connectionProviderID === providerID
          ? providerEndpoints
          : getProviderWithSettingsByID(connectionProviderID),
    });
    try {
      await testProviderConnection({
        providerInfoWithSettings: providerEndpoints,
        testModel: ({ modelID }) =>
          generator.getFirstResponseMessage({
            model: modelID,
            historyMessages: [
              {
                role: "user",
                content: "Hello",
              },
            ],
          }),
      });
    } catch (error: any) {
      throw Error(
        error?.message ||
          i18n._({
            id: "7zzUYe" /* Could not connect to the API. Please check your settings and try again. */,
          }),
      );
    }
  };
  const handlePatchSettings = async ({
    providerID,
    settings,
    shouldTest,
  }: HandlePatchSettingsInput) => {
    if (shouldTest) {
      await handleTestSettings({
        providerID,
        settings,
      });
    }
    setProviderSettings((previousProviderSettings) => ({
      ...previousProviderSettings,
      [providerID as string]: {
        ...previousProviderSettings[providerID!],
        ...settings,
      },
    }));
  };
  return (
    <ModelsTabContent
      areCustomModelsEnabled={areCustomModelsEnabled}
      setIsAddModelDialogOpen={setIsAddModelDialogOpen}
      tabList={tabList}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      selectedModelID={selectedModelID}
      setSelectedModelID={setSelectedModelID}
      managed={managed}
      getProviders={getProviders}
      selectedProviderID={selectedProviderID}
      setSelectedProviderID={setSelectedProviderID}
      modelsCountByProviderID={modelsCountByProviderID}
      installedModelsCountByProviderID={installedModelsCountByProviderID}
      providerSettings={providerSettings}
      checkProviderConfigured={checkProviderConfigured}
      handlePatchSettings={handlePatchSettings}
      handleTestSettings={handleTestSettings}
      defaultModel={defaultModel}
      modelsByProvider={modelsByProvider}
      setUserInstalledModelIDs={setUserInstalledModelIDs}
      setCustomModels={setCustomModels}
      modelsWithCustomParams={modelIDsWithCustomParams}
      setCustomModel={setCustomModel}
      customModels={customModels}
      setDefaultModel={setDefaultModel}
      modelsSettings={modelsSettings}
      setModelsSettings={setModelsSettings}
      allModels={allModels}
      enforceDefaultModel={enforceDefaultModel}
      canEditModelParameters={canEditModelParameters}
      ModelInfoView={ModelInfoView}
      getModelInfo={getModelInfo}
      serverHostConfig={serverHostConfig}
      isAddModelDialogOpen={isAddModelDialogOpen}
      customModel={customModel}
    />
  );
}

export const ModelsApi = {
  default: Models,
};
