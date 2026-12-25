import { ModelsTabContent } from "./ModelsTabContent.jsx";
import { i18n } from "@lingui/core";
import { useMemo, useState } from "react";
import { defaultModelId } from "./modelDefaults.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useInstalledModels } from "./useInstalledModels.js";
import {
  CUSTOM_PROVIDER,
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "../providers/ProviderCatalog.js";
import { useProviders } from "../providers/useProviders.js";
import { useGenerator } from "../chat/generation/useGenerator.js";
import { ModelSettingsOverrideGlobalToggle } from "./ModelSettingsOverrideGlobalToggle.jsx";
import {
  useCustomModels,
  useModelsSettings,
  useDefaultModel,
} from "./modelPreferences.js";
import { useProviderSettings } from "../providers/providerPreferences.js";

function ModelInfoView({ modelInfo }) {
  const id = modelInfo.id;
  const [modelsSettings, setModelsSettings] = useModelsSettings({});
  const modelSettings = modelsSettings?.[id];
  return (
    <ModelSettingsOverrideGlobalToggle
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

function Models({}) {
  const serverHostConfig = useChatRuntimeContext().serverHostConfig;
  const managed =
    serverHostConfig.managed &&
    serverHostConfig.externalAuthConfig?.type !== "setapp";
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
  const [isAppDialogOpen, setIsAppDialogOpen] = useState(false);
  const [customModel, setCustomModel] = useState(null);
  const [selectedTab, setSelectedTab] = useState(tabList[0]);
  const isChatFeatureEnabledResult = isChatFeatureEnabled(
    "customModels",
    serverHostConfig.chatFeatures,
  );
  const canEditModelParameters = isChatFeatureEnabled(
    "modelParametersSettings",
    serverHostConfig.chatFeatures,
  );
  const enforceDefaultModel = !!serverHostConfig?.useDefaultModelSettings;
  const mapped = Object.entries(modelsSettings)
    .filter(([key, modelsSetting]) => modelsSetting?.overrideGlobalParams)
    .map(([modelID]) => modelID);
  const getTotal = useMemo(() => {
    const filtered = allModels.filter(
      (model) => !model.deprecated || model.installed,
    );
    const total = filtered.reduce((accumulator, item) => {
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
    total.all = filtered;
    return total;
  }, [allModels, getProviderInfoByID]);
  const modelsCountByProviderID = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(getTotal).map(([key, list]) => [key, list.length]),
      ),
    [getTotal],
  );
  const installedModelsCountByProviderID = useMemo(() => {
    const total = installedModels.reduce((accumulator, installedModel) => {
      const providerID =
        installedModel.providerID &&
        getProviderInfoByID(installedModel.providerID)
          ? installedModel.providerID
          : CUSTOM_PROVIDER.id;
      accumulator[providerID] = (accumulator[providerID] || 0) + 1;
      return accumulator;
    }, {});
    total.all = installedModels.length;
    return total;
  }, [installedModels, getProviderInfoByID]);
  const getProviders = useMemo(
    () =>
      managed
        ? providers.filter((provider) => getTotal[provider.id]?.length)
        : providers,
    [managed, providers, getTotal],
  );
  const handleTestSettings = async ({ providerID, settings = {} }) => {
    const providerInfoByID = getProviderInfoByID(providerID);
    const providerEndpoints = resolveProviderEndpoints({
      providerInfo: providerInfoByID,
      settingValues: getDefaultProviderSettings({
        settingDefinitions: providerInfoByID.settingDefinitions,
        settingsValues: {
          ...(getProviderSettingsByID(providerID) || {}),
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
      await handleProviderInfoWithSettingsTestModel({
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
    } catch (error) {
      throw Error(
        error?.message ||
          i18n._({
            id: "7zzUYe" /* Could not connect to the API. Please check your settings and try again. */,
          }),
      );
    }
  };
  const handlePatchSettings = async ({ providerID, settings, shouldTest }) => {
    if (shouldTest) {
      await handleTestSettings({
        providerID,
        settings,
      });
    }
    setProviderSettings((previousProviderSettings) => ({
      ...previousProviderSettings,
      [providerID]: {
        ...previousProviderSettings[providerID],
        ...settings,
      },
    }));
  };
  return (
    <ModelsTabContent
      isChatFeatureEnabledResult={isChatFeatureEnabledResult}
      setIsAppDialogOpen={setIsAppDialogOpen}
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
      getTotal={getTotal}
      setUserInstalledModelIDs={setUserInstalledModelIDs}
      setCustomModels={setCustomModels}
      modelsWithCustomParams={mapped}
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
      isAppDialogOpen={isAppDialogOpen}
      customModel={customModel}
    />
  );
}

export const ModelsApi = {
  default: Models,
};

export {
  SAMPLE_PDF_DATA_URL,
  defaultApiEndpoints,
  modelInputClasses,
  formLabelClasses,
  modelSectionHeadingClasses,
  mapOpenRouterModel,
  customParamTypeOptions,
  detailEditButtonClasses,
} from "./modelsHelpers.js";
export {
  AddCircleDashedIcon,
  ArrowUpIcon,
  SortDescendingIcon,
  ModelIndicators,
} from "./ModelsIcons.jsx";
export { useDefaultModel, useStreaming } from "./modelPreferences.js";
export { useDefaultSystemMessage } from "../chat/chatPreferences.js";
export { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
