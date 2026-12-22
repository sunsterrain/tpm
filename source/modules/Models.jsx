import { SunIcon } from "./icons/SunIcon.jsx";
import { SlidersIcon } from "./icons/SlidersIcon.jsx";
import { ModelsTabContent } from "./ModelsViews/ModelsTabContent.jsx";
import "react/jsx-runtime";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"],
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"],
};
import { LabeledToggleSwitchApi as LabeledToggleSwitchApiImport } from "./ui/LabeledToggleSwitch.jsx";
import "./ui/ConfirmationButton.jsx";
import "./attachments/ImageUploader.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import * as React from "react";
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
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import {
  joinClassNames,
  defaultModelId,
  isChatFeatureEnabled,
} from "./ChatUtilities.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "./state/UuidUtilities.jsx";
import "./providers/ModelParametersEditor.jsx";
import "./providers/ModelSelector.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import { useChatRuntimeContext } from "./chat/ChatRuntimeContext.jsx";
import "./providers/DefaultModelParametersHook.jsx";
import { InstalledModelsHook } from "./providers/InstalledModelsHook.jsx";
import "./ui/ConfigurableToggleSwitch.jsx";
import { LocalState } from "./LocalState.jsx";
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  k: HeadlessuiReactPackage["Menu"],
  b: HeadlessuiReactPackage["MenuButton"],
  d: HeadlessuiReactPackage["MenuItem"],
  e: HeadlessuiReactPackage["MenuItems"],
};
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
import { ProviderCatalogApi as ProviderCatalogApiImport } from "./ProviderCatalog.jsx";
import {
  CUSTOM_PROVIDER,
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "./ProviderCatalog.jsx";
import * as DndKitSortablePackage from "@dnd-kit/sortable";
const DndKitSortableImport = {
  V: DndKitSortablePackage["SortableContext"],
  e: DndKitSortablePackage["arrayMove"],
  m: DndKitSortablePackage["rectSortingStrategy"],
  W: DndKitSortablePackage["verticalListSortingStrategy"],
  s: DndKitSortablePackage["useSortable"],
};
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"],
};
import "./ui/SidebarIconButton.jsx";
import "./icons/ListLayoutIcon.jsx";
import "./icons/MoreVerticalIcon.jsx";
import * as DraggingPackage from "./Dragging.jsx";
const DraggingImport = {
  f: DraggingPackage["Handle"],
};
import * as DraggingPackage2 from "./Dragging.jsx";
const DraggingImport2 = {
  f: DraggingPackage2["Dragging"],
};
import "./providers/ModelCapabilityIndicators.jsx";
import "./ui/SortableItem.jsx";
import "./ui/LazyRenderContainer.jsx";
import "./Dialog.jsx";
import "./ui/InteractionHooks.jsx";
import { ProviderSettingsHook } from "./providers/ProviderSettingsHook.jsx";
import { useGenerator } from "./ModelResponse.jsx";
import "./icons/ProhibitedAndGridIcons.jsx";
import "./icons/SettingsGearIcon.jsx";
import "./ProviderSettings.jsx";
let ModelsApi;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var LabeledToggleSwitchApi = LabeledToggleSwitchApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
import "./ModelsParts/ModelsOpenrouterSearchInputView.jsx";
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
let messageFWsBTs = {
  id: "fWsBTs",
};
let SAMPLE_PDF_DATA_URL =
  "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PCAvVHlwZSAvQ2F0YWxvZyAvUGFnZXMgMiAwIFIgPj4KZW5kb2JqCjIgMCBvYmoKPDwgL1R5cGUgL1BhZ2VzIC9LaWRzIFszIDAgUl0gL0NvdW50IDEgPj4KZW5kb2JqCjMgMCBvYmoKPDwgL1R5cGUgL1BhZ2UgL1BhcmVudCAyIDAgUiAvTWVkaWFCb3ggWzAgMCAxMDAgMTAwXSAvQ29udGVudHMgNCAwIFIgPj4KZW5kb2JqCjQgMCBvYmoKPDwgL0xlbmd0aCAxNTYgPj4Kc3RyZWFtCnEKMCAwIDAgcmcKMTAgNDUgNSAyNSByZSBmCjEwIDQyIDI1IDUgcmUgZgozMCA0NSA1IDI1IHJlIGYKMzAgMTUgNSAyNSByZSBmCjUwIDcwIDI1IDUgcmUgZgo3MCA0NSA1IDI1IHJlIGYKNTAgNDIgMjUgNSByZSBmCjUwIDE1IDUgMjUgcmUgZgo1MCAxMCAyNSA1IHJlIGYKUQplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAwOSAwMDAwMCBuIAowMDAwMDAwMDU4IDAwMDAwIG4gCjAwMDAwMDAxMTUgMDAwMDAwIG4gCjAwMDAwMDAyMDIgMDAwMDAwIG4gCnRyYWlsZXIKPDwgL1NpemUgNSAvUm9vdCAxIDAgUiA+PgpzdGFydHhyZWYKNDA5CiUlRU9GCg==";
let defaultApiEndpoints = {
  openai: "https://api.openai.com/v1/chat/completions",
  "openai-response-api": "https://api.openai.com/v1/responses",
  claude: "https://api.anthropic.com/v1/messages",
  gemini: "https://generativelanguage.googleapis.com/v1beta/models",
};
let modelInputClasses =
  "px-4 h-11 w-full text-sm bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 placeholder:opacity-50 focus:ring-blue-600 focus:ring-2 focus:ring-inset border-none rounded-xl disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400";
let formLabelClasses =
  "block antialiased text-sm font-semibold text-slate-900 leading-5 dark:text-white mb-2";
let modelSectionHeadingClasses =
  "text-sm font-semibold text-slate-900 dark:text-white antialiased";
let mapOpenRouterModel = (value) => {
  let options,
    startsWithPrefix =
      value.id.startsWith("anthropic/") || value.id.startsWith("~anthropic/"),
    value2 = value.architecture?.input_modalities?.includes("image"),
    output_modalities = value.architecture?.output_modalities,
    matches =
      value.id !== "openrouter/auto" && output_modalities?.includes("image"),
    value3 =
      value.supported_parameters?.includes("tools") ||
      value.supported_parameters?.includes("tool_choice"),
    value4 = value.architecture?.input_modalities?.includes("file"),
    value5 =
      value.supported_parameters?.includes("reasoning") ||
      value.supported_parameters?.includes("include_reasoning");
  if (value.pricing) {
    let callback = (value6) => {
      let NumberResult = Number(value6 || 0);
      return -1 === NumberResult ? -1 : Number((1e6 * NumberResult).toFixed(4));
    };
    (-1 ===
      (options = {
        prompt: callback(value.pricing?.prompt),
        completion: callback(value.pricing?.completion),
        cache_creation: callback(value.pricing?.input_cache_write),
        cache_read: callback(value.pricing?.input_cache_read),
      }).prompt ||
      -1 === options.completion) &&
      (options = undefined);
  }
  let result = {
    modelID: value.id,
    title: value.name,
    contextLength: value.context_length || 128e3,
    iconUrl: "/assets/providers/openrouter-logo.png",
    endpoint: startsWithPrefix
      ? "https://openrouter.ai/api/v1/messages"
      : "https://openrouter.ai/api/v1/chat/completions",
    description: value.description || value.name,
    apiType: startsWithPrefix ? "claude" : "openai",
    pluginSupported: value3,
    visionSupported: value2,
    pdfSupported: value4,
    systemMessageSupported: true,
    hasStreamUsageReport: true,
    promptCachingSupported: value.pricing?.input_cache_read !== undefined,
    reasoningSupported: value5,
    thinkingSupported: value5,
    streamOutputSupported: true,
    deprecated:
      !!value.expiration_date && new Date(value.expiration_date) < new Date(),
    knowledgeCutoffDate: value.knowledge_cutoff,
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
    pricePerMillionTokens: options,
  };
  value.supported_parameters?.includes("temperature") &&
    result.supportedParameters.push("temperature");
  value.supported_parameters?.includes("top_p") &&
    result.supportedParameters.push("topP");
  value.supported_parameters?.includes("max_tokens") &&
    result.supportedParameters.push("maxTokens", "contextLimit");
  value5 &&
    result.supportedParameters.push(
      startsWithPrefix
        ? {
            name: "reasoningEffort",
            transformer: "claudeThinkingAdaptive",
            options: ["low", "medium", "high"],
          }
        : "reasoningEffort",
    );
  value.supported_parameters?.includes("frequency_penalty") &&
    result.supportedParameters.push("frequencyPenalty");
  value.supported_parameters?.includes("presence_penalty") &&
    result.supportedParameters.push("presencePenalty");
  startsWithPrefix && result.supportedParameters.push("promptCachingEnabled");
  value.top_provider?.max_completion_tokens &&
    (result.maxOutputTokens = value.top_provider.max_completion_tokens);
  value.created &&
    (result.releaseDate = new Date(1e3 * value.created)
      .toISOString()
      .split("T")[0]);
  return result;
};
let customParamTypeOptions = ["string", "number", "boolean", "object"];
import "./ModelsParts/CustomModelEditor.jsx";
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
let useDefaultModel = LocalState("useDefaultModel");
let useDefaultSystemMessage = LocalState("useDefaultSystemMessage");
let useStreaming = LocalState("useStreaming");
import "./ModelsParts/NewSystemInstructionView.jsx";
var HeadlessuiReact = HeadlessuiReactImport;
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
var ProviderCatalogApi = ProviderCatalogApiImport;
let detailEditButtonClasses =
  "focus-visible:outline-slate-900 text-slate-900 dark:text-white disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 h-10 flex items-center justify-center rounded-xl gap-2";
import "./ModelsParts/ModelDetails.jsx";
var DndKitSortable = DndKitSortableImport;
var ReactHotToast = ReactHotToastImport;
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
var Dragging = DraggingImport;
var Dragging2 = DraggingImport2;
function ShowCustomParamsIndicatorShowLimitsIndicatorView({
  showCustomParamsIndicator,
  showLimitsIndicator,
  className,
}) {
  let { _: _ } = (0, LinguiReact.z)();
  return showCustomParamsIndicator || showLimitsIndicator ? (
    <Stack
      layout="row"
      align="center"
      gap="2"
      className={joinClassNames(className)}
    >
      {showCustomParamsIndicator ? (
        <Text
          layout="inlineFlex"
          noShrink
          className="text-orange-600"
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "x8gUnR",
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
            id: "FWdNXB",
          })}
        >
          <SunIcon className="h-3 w-3" />
        </Text>
      ) : null}
    </Stack>
  ) : null;
}
let messageFWsBTs2 = {
  id: "fWsBTs",
};
import "./ModelsParts/ModelList.jsx";
import { ModelSettingsOverrideGlobalToggleView } from "./ModelsParts/ModelSettingsOverrideGlobalToggleView.jsx";
let useModelsSettings = LocalState("useModelsSettings");
function ModelInfoView({ modelInfo }) {
  let id = modelInfo.id,
    [modelsSettings, setModelsSettings] = useModelsSettings({}),
    modelSettings = modelsSettings?.[id];
  return (
    <ModelSettingsOverrideGlobalToggleView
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
import "./ModelsParts/ProviderSettingsDialogView.jsx";
import "./ModelsParts/ProviderSettingsProviderListView.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Text } from "./components/ui/Text.jsx";
import { SvgIcon } from "./components/ui/SvgIcon.jsx";
let useDefaultModel2 = LocalState("useDefaultModel");
let useCustomModels = LocalState("useCustomModels");
let useModelsSettings2 = LocalState("useModelsSettings");
let useProviderSettings = LocalState("useProviderSettings");
function Models({}) {
  let serverHostConfig = useChatRuntimeContext().serverHostConfig,
    managed =
      serverHostConfig.managed &&
      serverHostConfig.externalAuthConfig?.type !== "setapp",
    {
      allModels,
      installedModels,
      setUserInstalledModelIDs,
      getAvailableDefaultModel,
      getModelInfo,
    } = InstalledModelsHook(),
    {
      providers,
      getProviderInfoByID,
      checkProviderConfigured,
      getProviderSettingsByID,
      getProviderWithSettingsByID,
    } = ProviderSettingsHook(),
    { createGenerator } = useGenerator(),
    value = React.useMemo(() => {
      let items = [
        {
          id: "model-list",
          label: LinguiCore.f._({
            id: "__nm2_",
          }),
        },
      ];
      managed ||
        items.push({
          id: "api-keys",
          label: LinguiCore.f._({
            id: "5h8ooz",
          }),
        });
      items.push({
        id: "global-settings",
        label: LinguiCore.f._({
          id: "qENI8q",
        }),
      });
      return items;
    }, [managed]),
    [providerSettings, setProviderSettings] = useProviderSettings({}),
    [selectedProviderID, setSelectedProviderID] = React.useState("all"),
    [defaultModel2, setDefaultModel2] = useDefaultModel2(defaultModelId),
    [modelsSettings2, setModelsSettings2] = useModelsSettings2({}),
    value2 = React.useMemo(
      () => getAvailableDefaultModel(),
      [getAvailableDefaultModel],
    ),
    [selectedModelID, setSelectedModelID] = React.useState(value2),
    [customModels, setCustomModels] = useCustomModels([]),
    [flag, setFlag] = React.useState(false),
    [customModel, setCustomModel] = React.useState(null),
    [selectedTab, setSelectedTab] = React.useState(value[0]),
    isChatFeatureEnabledResult = isChatFeatureEnabled(
      "customModels",
      serverHostConfig.chatFeatures,
    ),
    isChatFeatureEnabledResult2 = isChatFeatureEnabled(
      "modelParametersSettings",
      serverHostConfig.chatFeatures,
    ),
    isMissing = !!serverHostConfig?.useDefaultModelSettings,
    mapped = Object.entries(modelsSettings2)
      .filter(([value3, value4]) => value4?.overrideGlobalParams)
      .map(([value3]) => value3),
    record = React.useMemo(() => {
      let filtered = allModels.filter(
          (allModel) => !allModel.deprecated || allModel.installed,
        ),
        total = filtered.reduce((accumulator, item) => {
          let providerID =
            item.providerID && getProviderInfoByID(item.providerID)
              ? item.providerID
              : CUSTOM_PROVIDER.id;
          accumulator[providerID] || (accumulator[providerID] = []);
          accumulator[providerID].push(item);
          return accumulator;
        }, {});
      total.all = filtered;
      return total;
    }, [allModels, getProviderInfoByID]),
    value5 = React.useMemo(
      () =>
        Object.fromEntries(
          Object.entries(record).map(([value3, list]) => [value3, list.length]),
        ),
      [record],
    ),
    value6 = React.useMemo(() => {
      let total = installedModels.reduce((accumulator, item) => {
        let providerID =
          item.providerID && getProviderInfoByID(item.providerID)
            ? item.providerID
            : CUSTOM_PROVIDER.id;
        accumulator[providerID] = (accumulator[providerID] || 0) + 1;
        return accumulator;
      }, {});
      total.all = installedModels.length;
      return total;
    }, [installedModels, getProviderInfoByID]),
    value7 = React.useMemo(
      () =>
        managed
          ? providers.filter((provider) => record[provider.id]?.length)
          : providers,
      [managed, providers, record],
    ),
    callback = async ({ providerID, settings = {} }) => {
      let providerInfoByID = getProviderInfoByID(providerID),
        providerEndpoints = resolveProviderEndpoints({
          providerInfo: providerInfoByID,
          settingValues: getDefaultProviderSettings({
            settingDefinitions: providerInfoByID.settingDefinitions,
            settingsValues: {
              ...(getProviderSettingsByID(providerID) || {}),
              ...settings,
            },
          }),
        }),
        generator = createGenerator({
          getProviderWithSettingsByID: (value3) =>
            value3 === providerID
              ? providerEndpoints
              : getProviderWithSettingsByID(value3),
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
            LinguiCore.f._({
              id: "7zzUYe",
            }),
        );
      }
    },
    helper = async ({ providerID, settings, shouldTest }) => {
      shouldTest &&
        (await callback({
          providerID,
          settings,
        }));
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
      H={isChatFeatureEnabledResult}
      _={setFlag}
      b={value}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      selectedModelID={selectedModelID}
      setSelectedModelID={setSelectedModelID}
      i={managed}
      $={value7}
      selectedProviderID={selectedProviderID}
      setSelectedProviderID={setSelectedProviderID}
      Q={value5}
      X={value6}
      providerSettings={providerSettings}
      checkProviderConfigured={checkProviderConfigured}
      et={helper}
      ee={callback}
      defaultModel2={defaultModel2}
      q={record}
      setUserInstalledModelIDs={setUserInstalledModelIDs}
      setCustomModels={setCustomModels}
      G={mapped}
      setCustomModel={setCustomModel}
      customModels={customModels}
      setDefaultModel2={setDefaultModel2}
      modelsSettings2={modelsSettings2}
      setModelsSettings2={setModelsSettings2}
      allModels={allModels}
      J={isMissing}
      V={isChatFeatureEnabledResult2}
      ModelInfoView={ModelInfoView}
      getModelInfo={getModelInfo}
      serverHostConfig={serverHostConfig}
      U={flag}
      customModel={customModel}
    />
  );
}
ModelsApi = {
  default: Models,
};
export { ModelsApi };
export {
  LinguiReact,
  UuidUtilitiesApi,
  ChatUtilitiesApi,
  messageFWsBTs,
  SAMPLE_PDF_DATA_URL,
  mapOpenRouterModel,
  formLabelClasses,
  modelInputClasses,
  LabeledToggleSwitchApi,
  defaultApiEndpoints,
  modelSectionHeadingClasses,
  customParamTypeOptions,
  LoadingSpinnerApi,
  useDefaultModel,
  useDefaultSystemMessage,
  useStreaming,
  ChatRuntimeContextApi,
  LinguiCore,
  ProviderCatalogApi,
  WidthHeightView2,
  AddCircleDashedIcon,
  detailEditButtonClasses,
  HeadlessuiReact,
  ReactHotToast,
  messageFWsBTs2,
  SortDescendingIcon,
  Dragging2,
  DndKitSortable,
  ShowCustomParamsIndicatorShowLimitsIndicatorView,
  Dragging,
};
