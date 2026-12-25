import { SunIcon } from "./icons/SunIcon.jsx";
import { SlidersIcon } from "./icons/SlidersIcon.jsx";
import { ModelsTabContent } from "./ModelsViews/ModelsTabContent.jsx";
import { useLingui } from "@lingui/react";
import { i18n } from "@lingui/core";
import "./ui/LabeledToggleSwitch.jsx";
import "./ui/ConfirmationButton.jsx";
import "./attachments/ImageUploader.jsx";
import "./icons/LoadingSpinner.jsx";
import { useMemo, useState } from "react";
import "./ui/LabeledCheckbox.jsx";
import "./ui/SearchInput.jsx";
import "./ui/SecretInput.jsx";
import "./icons/ReactIconsMediumPack.jsx";
import "./icons/ReactIconsLargeSolidPack.jsx";
import "./ui/ThemedButton.jsx";
import "./icons/RadialSpinnerIcon.jsx";
import "./icons/ExternalLinkIcon.jsx";
import "./icons/WarningTriangleIcon.jsx";
import "./ui/TabBar.jsx";
import "./providers/GeminiRequestAdapter.jsx";
import "./providers/EndpointReachabilityCheck.jsx";
import "./providers/OpenAIChatCompletionsAdapter.jsx";
import { defaultModelId, isChatFeatureEnabled } from "./ChatUtilities.jsx";
import "./providers/ModelParametersEditor.jsx";
import "./providers/ModelSelector.jsx";
import { useChatRuntimeContext } from "./chat/ChatRuntimeContext.jsx";
import "./providers/DefaultModelParametersHook.jsx";
import { useInstalledModels } from "./providers/InstalledModelsHook.jsx";
import "./ui/ConfigurableToggleSwitch.jsx";
import { createPersistedState } from "./LocalState.jsx";
import "@headlessui/react";
import "./providers/ModelAndProviderIcons.jsx";
import "./icons/HistoryRefreshIcon.jsx";
import "./icons/ArrowUpIcon.jsx";
import "./icons/CheckIcon.jsx";
import "./icons/ChevronDownIcon.jsx";
import "./icons/ClipboardIcon.jsx";
import "./icons/ClipboardCheckIcon.jsx";
import "./icons/OverlappingSquaresIcon.jsx";
import "./icons/EyeIcon.jsx";
import "./icons/PlayIcon.jsx";
import "./icons/EditPencilIcon.jsx";
import "./icons/PuzzlePieceIcon.jsx";
import "./icons/TrashIcon.jsx";
import "./icons/UserOutlineIcon.jsx";
import "./icons/CloseIcon.jsx";
import "./icons/RadialIndicatorIcon.jsx";
import "./icons/ClockHistoryIcon.jsx";
import "./ChatStorage.jsx";
import "./icons/MinusIcon.jsx";
import {
  CUSTOM_PROVIDER,
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "./ProviderCatalog.jsx";
import "@dnd-kit/sortable";
import "react-hot-toast";
import "./ui/SidebarIconButton.jsx";
import "./icons/ListLayoutIcon.jsx";
import "./icons/MoreVerticalIcon.jsx";
import "./Dragging.jsx";
import "./providers/ModelCapabilityIndicators.jsx";
import "./ui/SortableItem.jsx";
import "./ui/LazyRenderContainer.jsx";
import "./Dialog.jsx";
import "./ui/InteractionHooks.jsx";
import { useProviders } from "./providers/ProviderSettingsHook.jsx";
import { useGenerator } from "./ModelResponse.jsx";
import "./icons/ProhibitedAndGridIcons.jsx";
import "./icons/SettingsGearIcon.jsx";
import "./ProviderSettings.jsx";
import "./ModelsParts/ModelsOpenrouterSearchInput.jsx";
const somethingWentWrongMessage = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
const SAMPLE_PDF_DATA_URL =
  "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PCAvVHlwZSAvQ2F0YWxvZyAvUGFnZXMgMiAwIFIgPj4KZW5kb2JqCjIgMCBvYmoKPDwgL1R5cGUgL1BhZ2VzIC9LaWRzIFszIDAgUl0gL0NvdW50IDEgPj4KZW5kb2JqCjMgMCBvYmoKPDwgL1R5cGUgL1BhZ2UgL1BhcmVudCAyIDAgUiAvTWVkaWFCb3ggWzAgMCAxMDAgMTAwXSAvQ29udGVudHMgNCAwIFIgPj4KZW5kb2JqCjQgMCBvYmoKPDwgL0xlbmd0aCAxNTYgPj4Kc3RyZWFtCnEKMCAwIDAgcmcKMTAgNDUgNSAyNSByZSBmCjEwIDQyIDI1IDUgcmUgZgozMCA0NSA1IDI1IHJlIGYKMzAgMTUgNSAyNSByZSBmCjUwIDcwIDI1IDUgcmUgZgo3MCA0NSA1IDI1IHJlIGYKNTAgNDIgMjUgNSByZSBmCjUwIDE1IDUgMjUgcmUgZgo1MCAxMCAyNSA1IHJlIGYKUQplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAwOSAwMDAwMCBuIAowMDAwMDAwMDU4IDAwMDAwIG4gCjAwMDAwMDAxMTUgMDAwMDAwIG4gCjAwMDAwMDAyMDIgMDAwMDAwIG4gCnRyYWlsZXIKPDwgL1NpemUgNSAvUm9vdCAxIDAgUiA+PgpzdGFydHhyZWYKNDA5CiUlRU9GCg==";
const defaultApiEndpoints = {
  openai: "https://api.openai.com/v1/chat/completions",
  "openai-response-api": "https://api.openai.com/v1/responses",
  claude: "https://api.anthropic.com/v1/messages",
  gemini: "https://generativelanguage.googleapis.com/v1beta/models",
};
const modelInputClasses =
  "px-4 h-11 w-full text-sm bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 placeholder:opacity-50 focus:ring-blue-600 focus:ring-2 focus:ring-inset border-none rounded-xl disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400";
const formLabelClasses =
  "block antialiased text-sm font-semibold text-slate-900 leading-5 dark:text-white mb-2";
const modelSectionHeadingClasses =
  "text-sm font-semibold text-slate-900 dark:text-white antialiased";
const mapOpenRouterModel = (openRouterModel) => {
  let pricePerMillionTokens;
  const startsWithPrefix =
    openRouterModel.id.startsWith("anthropic/") ||
    openRouterModel.id.startsWith("~anthropic/");
  const visionSupported =
    openRouterModel.architecture?.input_modalities?.includes("image");
  const output_modalities = openRouterModel.architecture?.output_modalities;
  const matches =
    openRouterModel.id !== "openrouter/auto" &&
    output_modalities?.includes("image");
  const pluginSupported =
    openRouterModel.supported_parameters?.includes("tools") ||
    openRouterModel.supported_parameters?.includes("tool_choice");
  const pdfSupported =
    openRouterModel.architecture?.input_modalities?.includes("file");
  const reasoningSupported =
    openRouterModel.supported_parameters?.includes("reasoning") ||
    openRouterModel.supported_parameters?.includes("include_reasoning");
  if (openRouterModel.pricing) {
    const getFixed = (completion) => {
      const NumberResult = Number(completion || 0);
      return NumberResult === -1 ? -1 : Number((1e6 * NumberResult).toFixed(4));
    };
    pricePerMillionTokens = {
      prompt: getFixed(openRouterModel.pricing?.prompt),
      completion: getFixed(openRouterModel.pricing?.completion),
      cache_creation: getFixed(openRouterModel.pricing?.input_cache_write),
      cache_read: getFixed(openRouterModel.pricing?.input_cache_read),
    };
    if (
      pricePerMillionTokens.prompt === -1 ||
      pricePerMillionTokens.completion === -1
    ) {
      pricePerMillionTokens = undefined;
    }
  }
  const result = {
    modelID: openRouterModel.id,
    title: openRouterModel.name,
    contextLength: openRouterModel.context_length || 128e3,
    iconUrl: "/assets/providers/openrouter-logo.png",
    endpoint: startsWithPrefix
      ? "https://openrouter.ai/api/v1/messages"
      : "https://openrouter.ai/api/v1/chat/completions",
    description: openRouterModel.description || openRouterModel.name,
    apiType: startsWithPrefix ? "claude" : "openai",
    pluginSupported,
    visionSupported,
    pdfSupported,
    systemMessageSupported: true,
    hasStreamUsageReport: true,
    promptCachingSupported:
      openRouterModel.pricing?.input_cache_read !== undefined,
    reasoningSupported,
    thinkingSupported: reasoningSupported,
    streamOutputSupported: true,
    deprecated:
      !!openRouterModel.expiration_date &&
      new Date(openRouterModel.expiration_date) < new Date(),
    knowledgeCutoffDate: openRouterModel.knowledge_cutoff,
    supportedParameters: [],
    bodyRows: matches
      ? [
          {
            key: "modalities",
            value: JSON.stringify(output_modalities),
            type: "object",
          },
        ]
      : [],
    pricePerMillionTokens,
  };
  if (openRouterModel.supported_parameters?.includes("temperature")) {
    result.supportedParameters.push("temperature");
  }
  if (openRouterModel.supported_parameters?.includes("top_p")) {
    result.supportedParameters.push("topP");
  }
  if (openRouterModel.supported_parameters?.includes("max_tokens")) {
    result.supportedParameters.push("maxTokens", "contextLimit");
  }
  if (reasoningSupported) {
    result.supportedParameters.push(
      startsWithPrefix
        ? {
            name: "reasoningEffort",
            transformer: "claudeThinkingAdaptive",
            options: ["low", "medium", "high"],
          }
        : "reasoningEffort",
    );
  }
  if (openRouterModel.supported_parameters?.includes("frequency_penalty")) {
    result.supportedParameters.push("frequencyPenalty");
  }
  if (openRouterModel.supported_parameters?.includes("presence_penalty")) {
    result.supportedParameters.push("presencePenalty");
  }
  if (startsWithPrefix) {
    result.supportedParameters.push("promptCachingEnabled");
  }
  if (openRouterModel.top_provider?.max_completion_tokens) {
    result.maxOutputTokens = openRouterModel.top_provider.max_completion_tokens;
  }
  if (openRouterModel.created) {
    result.releaseDate = new Date(1e3 * openRouterModel.created)
      .toISOString()
      .split("T")[0];
  }
  return result;
};
const customParamTypeOptions = ["string", "number", "boolean", "object"];
import "./ModelsParts/CustomModelEditor.jsx";
const useDefaultModel = createPersistedState("useDefaultModel");
const useDefaultSystemMessage = createPersistedState("useDefaultSystemMessage");
const useStreaming = createPersistedState("useStreaming");
import "./ModelsParts/GlobalModelSettings.jsx";
function AddCircleDashedIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <polyline points="1.872 3.305 2.28 6.25 5.224 5.843" />
        <path d="M2.499,12.211c-.415-.838-.671-1.761-.734-2.728" />
        <path d="M6.735,15.888c-.936-.307-1.78-.795-2.496-1.42" />
        <path d="M14.479,13.749c.613-.706,1.094-1.535,1.399-2.454" />
        <path d="M9.451,16.237c.983-.06,1.923-.32,2.774-.743" />
        <path d="M16.232,8.484c-.265-3.763-3.401-6.734-7.232-6.734-3.031,0-5.627,1.86-6.71,4.5" />
        <line x1="9" y1="7" x2="9" y2="11" />
        <line x1="7" y1="9" x2="11" y2="9" />
      </g>
    </SvgIcon>
  );
}
function WidthHeightView2({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <polyline
          fill="none"
          points="5 9.75 9 5.75 13 9.75"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="5.75"
          y2="15.25"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="2.75"
          x2="15.25"
          y1="2.75"
          y2="2.75"
        />
      </g>
    </SvgIcon>
  );
}
const detailEditButtonClasses =
  "focus-visible:outline-slate-900 text-slate-900 dark:text-white disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 h-10 flex items-center justify-center rounded-xl gap-2";
import "./ModelsParts/ModelDetails.jsx";
function SortDescendingIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M14.72,12.22l-1.22,1.22V6.25c0-.414-.336-.75-.75-.75s-.75,.336-.75,.75v7.189l-1.22-1.22c-.293-.293-.768-.293-1.061,0s-.293,.768,0,1.061l2.5,2.5c.146,.146,.338,.22,.53,.22s.384-.073,.53-.22l2.5-2.5c.293-.293,.293-.768,0-1.061s-.768-.293-1.061,0Z"
          fill="currentColor"
        />
        <path
          d="M10,9.75c0-.414-.336-.75-.75-.75H2.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75h6.5c.414,0,.75-.336,.75-.75Z"
          fill="currentColor"
        />
        <path
          d="M2.75,7h6.5c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75H2.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75Z"
          fill="currentColor"
        />
        <path
          d="M2.75,3.5H12.75c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75H2.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75Z"
          fill="currentColor"
        />
      </g>
    </SvgIcon>
  );
}
function ShowCustomParamsIndicatorShowLimitsIndicatorView({
  showCustomParamsIndicator,
  showLimitsIndicator,
  className,
}) {
  const { _ } = useLingui();
  if (showCustomParamsIndicator || showLimitsIndicator) {
    return (
      <Row gap="2" className={joinClassNames(className)}>
        {showCustomParamsIndicator ? (
          <Text
            layout="inlineFlex"
            noShrink
            className="text-orange-600"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "x8gUnR" /* Custom parameters applied */,
            })}
          >
            <SlidersIcon className="h-3 w-3" />
          </Text>
        ) : null}
        {showLimitsIndicator ? (
          <Text
            layout="inlineFlex"
            noShrink
            className="text-slate-400"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "FWdNXB" /* Access and limits applied */,
            })}
          >
            <SunIcon className="h-3 w-3" />
          </Text>
        ) : null}
      </Row>
    );
  }
  return null;
}
import "./ModelsParts/ModelList.jsx";
import { ModelSettingsOverrideGlobalToggle } from "./ModelsParts/ModelSettingsOverrideGlobalToggle.jsx";
const useModelsSettings = createPersistedState("useModelsSettings");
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
import "./ModelsParts/ProviderSettingsDialog.jsx";
import "./ModelsParts/ProviderSettingsProviderList.jsx";
import { Row } from "./components/ui/Row.jsx";
import { Text } from "./components/ui/Text.jsx";
import { SvgIcon } from "./components/ui/SvgIcon.jsx";
import { joinClassNames } from "./ui/joinClassNames.jsx";
const useStoredDefaultModel = createPersistedState("useDefaultModel");
const useCustomModels = createPersistedState("useCustomModels");
const useStoredModelsSettings = createPersistedState("useModelsSettings");
const useProviderSettings = createPersistedState("useProviderSettings");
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
  const [defaultModel, setDefaultModel] = useStoredDefaultModel(defaultModelId);
  const [modelsSettings, setModelsSettings] = useStoredModelsSettings({});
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
const ModelsApi = {
  default: Models,
};
export { ModelsApi };
export {
  somethingWentWrongMessage,
  SAMPLE_PDF_DATA_URL,
  mapOpenRouterModel,
  formLabelClasses,
  modelInputClasses,
  defaultApiEndpoints,
  modelSectionHeadingClasses,
  customParamTypeOptions,
  useDefaultModel,
  useDefaultSystemMessage,
  useStreaming,
  WidthHeightView2,
  AddCircleDashedIcon,
  detailEditButtonClasses,
  SortDescendingIcon,
  ShowCustomParamsIndicatorShowLimitsIndicatorView,
};
