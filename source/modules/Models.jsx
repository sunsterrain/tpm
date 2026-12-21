import { SunIcon } from "./icons/SunIcon.jsx";
import { SlidersIcon } from "./icons/SlidersIcon.jsx";
import { renderModelsTabContent } from "./ModelsViews/ModelsTabContent.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import { ProviderSettingsApi as ProviderSettingsApiImport } from "./ProviderSettings.jsx";
import { LabeledToggleSwitchApi as LabeledToggleSwitchApiImport } from "./ui/LabeledToggleSwitch.jsx";
import { ConfirmationButtonApi as ConfirmationButtonApiImport } from "./ui/ConfirmationButton.jsx";
import { ImageUploaderApi as ImageUploaderApiImport } from "./attachments/ImageUploader.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LabeledCheckboxApi as LabeledCheckboxApiImport } from "./ui/LabeledCheckbox.jsx";
import { SearchInputApi as SearchInputApiImport } from "./ui/SearchInput.jsx";
import { SecretInputApi as SecretInputApiImport } from "./ui/SecretInput.jsx";
import { ReactIconsMediumPackApi as ReactIconsMediumPackApiImport } from "./icons/ReactIconsMediumPack.jsx";
import { ReactIconsLargeSolidPackApi as ReactIconsLargeSolidPackApiImport } from "./icons/ReactIconsLargeSolidPack.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "./ui/ThemedButton.jsx";
import { ProhibitedAndGridIconsApi as ProhibitedAndGridIconsApiImport } from "./icons/ProhibitedAndGridIcons.jsx";
import { SidebarIconButtonApi as SidebarIconButtonApiImport } from "./ui/SidebarIconButton.jsx";
import { RadialSpinnerIconApi as RadialSpinnerIconApiImport } from "./icons/RadialSpinnerIcon.jsx";
import { ExternalLinkIconApi as ExternalLinkIconApiImport } from "./icons/ExternalLinkIcon.jsx";
import { WarningTriangleIconApi as WarningTriangleIconApiImport } from "./icons/WarningTriangleIcon.jsx";
import { ChatStorageSection10 as ChatStorageSection10Import } from "./ChatStorage.jsx";
import { TabBarApi as TabBarApiImport } from "./ui/TabBar.jsx";
import { GeminiRequestAdapterApi as GeminiRequestAdapterApiImport } from "./providers/GeminiRequestAdapter.jsx";
import { EndpointReachabilityCheckApi as EndpointReachabilityCheckApiImport } from "./providers/EndpointReachabilityCheck.jsx";
import { OpenAIChatCompletionsAdapterSection1 as OpenAIChatCompletionsAdapterSection1Import } from "./providers/OpenAIChatCompletionsAdapter.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "./state/UuidUtilities.jsx";
import { ModelParametersEditorApi as ModelParametersEditorApiImport } from "./providers/ModelParametersEditor.jsx";
import { ModelSelectorApi as ModelSelectorApiImport } from "./providers/ModelSelector.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import { DefaultModelParametersHookApi as DefaultModelParametersHookApiImport } from "./providers/DefaultModelParametersHook.jsx";
import { InstalledModelsHookApi as InstalledModelsHookApiImport } from "./providers/InstalledModelsHook.jsx";
import { ConfigurableToggleSwitchApi as ConfigurableToggleSwitchApiImport } from "./ui/ConfigurableToggleSwitch.jsx";
import { LocalStateApi as LocalStateApiImport } from "./LocalState.jsx";
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  k: HeadlessuiReactPackage["Menu"],
  b: HeadlessuiReactPackage["MenuButton"],
  d: HeadlessuiReactPackage["MenuItem"],
  e: HeadlessuiReactPackage["MenuItems"]
};
import { ModelAndProviderIconsApi as ModelAndProviderIconsApiImport } from "./providers/ModelAndProviderIcons.jsx";
import { HistoryRefreshIconApi as HistoryRefreshIconApiImport } from "./icons/HistoryRefreshIcon.jsx";
import { ArrowUpIconApi as ArrowUpIconApiImport } from "./icons/ArrowUpIcon.jsx";
import { CheckIconApi as CheckIconApiImport } from "./icons/CheckIcon.jsx";
import { ChevronDownIconApi as ChevronDownIconApiImport } from "./icons/ChevronDownIcon.jsx";
import { ClipboardIconApi as ClipboardIconApiImport } from "./icons/ClipboardIcon.jsx";
import { ClipboardCheckIconApi as ClipboardCheckIconApiImport } from "./icons/ClipboardCheckIcon.jsx";
import { OverlappingSquaresIconApi as OverlappingSquaresIconApiImport } from "./icons/OverlappingSquaresIcon.jsx";
import { EyeIconApi as EyeIconApiImport } from "./icons/EyeIcon.jsx";
import { PlayIconApi as PlayIconApiImport } from "./icons/PlayIcon.jsx";
import { EditPencilIconApi as EditPencilIconApiImport } from "./icons/EditPencilIcon.jsx";
import { PuzzlePieceIconApi as PuzzlePieceIconApiImport } from "./icons/PuzzlePieceIcon.jsx";
import { TrashIconApi as TrashIconApiImport } from "./icons/TrashIcon.jsx";
import { UserOutlineIconApi as UserOutlineIconApiImport } from "./icons/UserOutlineIcon.jsx";
import { CloseIconApi as CloseIconApiImport } from "./icons/CloseIcon.jsx";
import { RadialIndicatorIconApi as RadialIndicatorIconApiImport } from "./icons/RadialIndicatorIcon.jsx";
import { ClockHistoryIconApi as ClockHistoryIconApiImport } from "./icons/ClockHistoryIcon.jsx";
import { ChatStorageSection13 as ChatStorageSection13Import } from "./ChatStorage.jsx";
import { MinusIconApi as MinusIconApiImport } from "./icons/MinusIcon.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "./ProviderCatalog.jsx";
import * as DndKitSortablePackage from "@dnd-kit/sortable";
const DndKitSortableImport = {
  V: DndKitSortablePackage["SortableContext"],
  e: DndKitSortablePackage["arrayMove"],
  m: DndKitSortablePackage["rectSortingStrategy"],
  W: DndKitSortablePackage["verticalListSortingStrategy"],
  s: DndKitSortablePackage["useSortable"]
};
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { SidebarIconButtonSection1 as SidebarIconButtonSection1Import } from "./ui/SidebarIconButton.jsx";
import { ListLayoutIconApi as ListLayoutIconApiImport } from "./icons/ListLayoutIcon.jsx";
import { MoreVerticalIconApi as MoreVerticalIconApiImport } from "./icons/MoreVerticalIcon.jsx";
import * as DraggingPackage from "./Dragging.jsx";
const DraggingImport = {
  f: DraggingPackage["Handle"]
};
import * as DraggingPackage2 from "./Dragging.jsx";
const DraggingImport2 = {
  f: DraggingPackage2["Dragging"]
};
import { ModelCapabilityIndicatorsApi as ModelCapabilityIndicatorsApiImport } from "./providers/ModelCapabilityIndicators.jsx";
import { SortableItemApi as SortableItemApiImport } from "./ui/SortableItem.jsx";
import { SunIconApi as SunIconApiImport } from "./icons/SunIcon.jsx";
import { SlidersIconApi as SlidersIconApiImport } from "./icons/SlidersIcon.jsx";
import { LazyRenderContainerApi as LazyRenderContainerApiImport } from "./ui/LazyRenderContainer.jsx";
import { DialogApi as DialogApiImport } from "./Dialog.jsx";
import { InteractionHooksApi as InteractionHooksApiImport } from "./ui/InteractionHooks.jsx";
import { ProviderSettingsHookApi as ProviderSettingsHookApiImport } from "./providers/ProviderSettingsHook.jsx";
import { ModelResponseApi as ModelResponseApiImport } from "./ModelResponse.jsx";
import { ProhibitedAndGridIconsSection1 as ProhibitedAndGridIconsSection1Import } from "./icons/ProhibitedAndGridIcons.jsx";
import { SettingsGearIconApi as SettingsGearIconApiImport } from "./icons/SettingsGearIcon.jsx";
import { ProviderSettingsSection2 as ProviderSettingsSection2Import } from "./ProviderSettings.jsx";
import { ProviderSettingsSection3 as ProviderSettingsSection3Import } from "./ProviderSettings.jsx";
let ModelsApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var ProviderSettingsApi = ProviderSettingsApiImport;
var LabeledToggleSwitchApi = LabeledToggleSwitchApiImport;
var ConfirmationButtonApi = ConfirmationButtonApiImport;
var ImageUploaderApi = ImageUploaderApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var React = ReactImport;
var LabeledCheckboxApi = LabeledCheckboxApiImport;
var SearchInputApi = SearchInputApiImport;
import { ModelsOpenrouterSearchInputView } from "./ModelsParts/ModelsOpenrouterSearchInputView.jsx";
var SecretInputApi = SecretInputApiImport;
var ReactIconsMediumPackApi = ReactIconsMediumPackApiImport;
var ReactIconsLargeSolidPackApi = ReactIconsLargeSolidPackApiImport;
var ThemedButtonApi = ThemedButtonApiImport;
var ProhibitedAndGridIconsApi = ProhibitedAndGridIconsApiImport;
var SidebarIconButtonApi = SidebarIconButtonApiImport;
var RadialSpinnerIconApi = RadialSpinnerIconApiImport;
var ExternalLinkIconApi = ExternalLinkIconApiImport;
var WarningTriangleIconApi = WarningTriangleIconApiImport;
var ChatStorageSection10 = ChatStorageSection10Import;
var TabBarApi = TabBarApiImport;
var GeminiRequestAdapterApi = GeminiRequestAdapterApiImport;
var EndpointReachabilityCheckApi = EndpointReachabilityCheckApiImport;
var OpenAIChatCompletionsAdapterSection1 = OpenAIChatCompletionsAdapterSection1Import;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
let O = {
  id: "fWsBTs"
};
let I = "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PCAvVHlwZSAvQ2F0YWxvZyAvUGFnZXMgMiAwIFIgPj4KZW5kb2JqCjIgMCBvYmoKPDwgL1R5cGUgL1BhZ2VzIC9LaWRzIFszIDAgUl0gL0NvdW50IDEgPj4KZW5kb2JqCjMgMCBvYmoKPDwgL1R5cGUgL1BhZ2UgL1BhcmVudCAyIDAgUiAvTWVkaWFCb3ggWzAgMCAxMDAgMTAwXSAvQ29udGVudHMgNCAwIFIgPj4KZW5kb2JqCjQgMCBvYmoKPDwgL0xlbmd0aCAxNTYgPj4Kc3RyZWFtCnEKMCAwIDAgcmcKMTAgNDUgNSAyNSByZSBmCjEwIDQyIDI1IDUgcmUgZgozMCA0NSA1IDI1IHJlIGYKMzAgMTUgNSAyNSByZSBmCjUwIDcwIDI1IDUgcmUgZgo3MCA0NSA1IDI1IHJlIGYKNTAgNDIgMjUgNSByZSBmCjUwIDE1IDUgMjUgcmUgZgo1MCAxMCAyNSA1IHJlIGYKUQplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAwOSAwMDAwMCBuIAowMDAwMDAwMDU4IDAwMDAwIG4gCjAwMDAwMDAxMTUgMDAwMDAwIG4gCjAwMDAwMDAyMDIgMDAwMDAwIG4gCnRyYWlsZXIKPDwgL1NpemUgNSAvUm9vdCAxIDAgUiA+PgpzdGFydHhyZWYKNDA5CiUlRU9GCg==";
let T = {
  openai: "https://api.openai.com/v1/chat/completions",
  "openai-response-api": "https://api.openai.com/v1/responses",
  claude: "https://api.anthropic.com/v1/messages",
  gemini: "https://generativelanguage.googleapis.com/v1beta/models"
};
let D = "px-4 h-11 w-full text-sm bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 placeholder:opacity-50 focus:ring-blue-600 focus:ring-2 focus:ring-inset border-none rounded-xl disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400";
let P = "block antialiased text-sm font-semibold text-slate-900 leading-5 dark:text-white mb-2";
let E = "text-sm font-semibold text-slate-900 dark:text-white antialiased";
let L = e => {
  let t,
    s = e.id.startsWith("anthropic/") || e.id.startsWith("~anthropic/"),
    a = e.architecture?.input_modalities?.includes("image"),
    l = e.architecture?.output_modalities,
    i = "openrouter/auto" !== e.id && l?.includes("image"),
    d = e.supported_parameters?.includes("tools") || e.supported_parameters?.includes("tool_choice"),
    r = e.architecture?.input_modalities?.includes("file"),
    n = e.supported_parameters?.includes("reasoning") || e.supported_parameters?.includes("include_reasoning");
  if (e.pricing) {
    let s = e => {
      let t = Number(e || 0);
      return -1 === t ? -1 : Number((1e6 * t).toFixed(4));
    };
    (-1 === (t = {
      prompt: s(e.pricing?.prompt),
      completion: s(e.pricing?.completion),
      cache_creation: s(e.pricing?.input_cache_write),
      cache_read: s(e.pricing?.input_cache_read)
    }).prompt || -1 === t.completion) && (t = void 0);
  }
  let o = {
    modelID: e.id,
    title: e.name,
    contextLength: e.context_length || 128e3,
    iconUrl: "/assets/providers/openrouter-logo.png",
    endpoint: s ? "https://openrouter.ai/api/v1/messages" : "https://openrouter.ai/api/v1/chat/completions",
    description: e.description || e.name,
    apiType: s ? "claude" : "openai",
    pluginSupported: d,
    visionSupported: a,
    pdfSupported: r,
    systemMessageSupported: true,
    hasStreamUsageReport: true,
    promptCachingSupported: e.pricing?.input_cache_read !== void 0,
    reasoningSupported: n,
    thinkingSupported: n,
    streamOutputSupported: true,
    deprecated: !!e.expiration_date && new Date(e.expiration_date) < new Date(),
    knowledgeCutoffDate: e.knowledge_cutoff,
    supportedParameters: [],
    bodyRows: i ? [{
      key: "modalities",
      value: JSON.stringify(l),
      type: "object"
    }] : [],
    pricePerMillionTokens: t
  };
  return e.supported_parameters?.includes("temperature") && o.supportedParameters.push("temperature"), e.supported_parameters?.includes("top_p") && o.supportedParameters.push("topP"), e.supported_parameters?.includes("max_tokens") && o.supportedParameters.push("maxTokens", "contextLimit"), n && o.supportedParameters.push(s ? {
    name: "reasoningEffort",
    transformer: "claudeThinkingAdaptive",
    options: ["low", "medium", "high"]
  } : "reasoningEffort"), e.supported_parameters?.includes("frequency_penalty") && o.supportedParameters.push("frequencyPenalty"), e.supported_parameters?.includes("presence_penalty") && o.supportedParameters.push("presencePenalty"), s && o.supportedParameters.push("promptCachingEnabled"), e.top_provider?.max_completion_tokens && (o.maxOutputTokens = e.top_provider.max_completion_tokens), e.created && (o.releaseDate = new Date(1e3 * e.created).toISOString().split("T")[0]), o;
};
let U = ["string", "number", "boolean", "object"];
import { CustomModelEditor } from "./ModelsParts/CustomModelEditor.jsx";
var ModelParametersEditorApi = ModelParametersEditorApiImport;
var ModelSelectorApi = ModelSelectorApiImport;
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var DefaultModelParametersHookApi = DefaultModelParametersHookApiImport;
var InstalledModelsHookApi = InstalledModelsHookApiImport;
var ConfigurableToggleSwitchApi = ConfigurableToggleSwitchApiImport;
var LocalStateApi = LocalStateApiImport;
let useDefaultModel = (0, LocalStateApi.f)("useDefaultModel");
let useDefaultSystemMessage = (0, LocalStateApi.f)("useDefaultSystemMessage");
let useStreaming = (0, LocalStateApi.f)("useStreaming");
import { NewSystemInstructionView } from "./ModelsParts/NewSystemInstructionView.jsx";
var HeadlessuiReact = HeadlessuiReactImport;
var ModelAndProviderIconsApi = ModelAndProviderIconsApiImport;
var HistoryRefreshIconApi = HistoryRefreshIconApiImport;
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...l
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
      {<g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} stroke={"currentColor"}>
          {[<polyline points={"1.872 3.305 2.28 6.25 5.224 5.843"} />, <path d={"M2.499,12.211c-.415-.838-.671-1.761-.734-2.728"} />, <path d={"M6.735,15.888c-.936-.307-1.78-.795-2.496-1.42"} />, <path d={"M14.479,13.749c.613-.706,1.094-1.535,1.399-2.454"} />, <path d={"M9.451,16.237c.983-.06,1.923-.32,2.774-.743"} />, <path d={"M16.232,8.484c-.265-3.763-3.401-6.734-7.232-6.734-3.031,0-5.627,1.86-6.71,4.5"} />, <line x1={"9"} y1={"7"} x2={"9"} y2={"11"} />, <line x1={"7"} y1={"9"} x2={"11"} y2={"9"} />]}
        </g>}
    </svg>;
}
var ArrowUpIconApi = ArrowUpIconApiImport;
function WidthHeightView2({
  className = "",
  width = "18px",
  height = "18px",
  ...l
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
      {<g fill={"currentColor"}>
          {[<polyline fill={"none"} points={"5 9.75 9 5.75 13 9.75"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <line fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"9"} x2={"9"} y1={"5.75"} y2={"15.25"} />, <line fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"2.75"} x2={"15.25"} y1={"2.75"} y2={"2.75"} />]}
        </g>}
    </svg>;
}
var CheckIconApi = CheckIconApiImport;
var ChevronDownIconApi = ChevronDownIconApiImport;
var ClipboardIconApi = ClipboardIconApiImport;
var ClipboardCheckIconApi = ClipboardCheckIconApiImport;
var OverlappingSquaresIconApi = OverlappingSquaresIconApiImport;
var EyeIconApi = EyeIconApiImport;
var PlayIconApi = PlayIconApiImport;
var EditPencilIconApi = EditPencilIconApiImport;
var PuzzlePieceIconApi = PuzzlePieceIconApiImport;
var TrashIconApi = TrashIconApiImport;
var UserOutlineIconApi = UserOutlineIconApiImport;
var CloseIconApi = CloseIconApiImport;
var RadialIndicatorIconApi = RadialIndicatorIconApiImport;
var ClockHistoryIconApi = ClockHistoryIconApiImport;
var ChatStorageSection13 = ChatStorageSection13Import;
var MinusIconApi = MinusIconApiImport;
var ProviderCatalogApi = ProviderCatalogApiImport;
let ej = "focus-visible:outline-slate-900 text-slate-900 dark:text-white disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 h-10 flex items-center justify-center rounded-xl gap-2";
import { ModelDetails } from "./ModelsParts/ModelDetails.jsx";
var DndKitSortable = DndKitSortableImport;
var ReactHotToast = ReactHotToastImport;
var SidebarIconButtonSection1 = SidebarIconButtonSection1Import;
var ListLayoutIconApi = ListLayoutIconApiImport;
function WidthHeightView3({
  className = "",
  width = "18px",
  height = "18px",
  ...l
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
      {<g fill={"currentColor"}>
          {[<path d={"M14.72,12.22l-1.22,1.22V6.25c0-.414-.336-.75-.75-.75s-.75,.336-.75,.75v7.189l-1.22-1.22c-.293-.293-.768-.293-1.061,0s-.293,.768,0,1.061l2.5,2.5c.146,.146,.338,.22,.53,.22s.384-.073,.53-.22l2.5-2.5c.293-.293,.293-.768,0-1.061s-.768-.293-1.061,0Z"} fill={"currentColor"} />, <path d={"M10,9.75c0-.414-.336-.75-.75-.75H2.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75h6.5c.414,0,.75-.336,.75-.75Z"} fill={"currentColor"} />, <path d={"M2.75,7h6.5c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75H2.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75Z"} fill={"currentColor"} />, <path d={"M2.75,3.5H12.75c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75H2.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75Z"} fill={"currentColor"} />]}
        </g>}
    </svg>;
}
var MoreVerticalIconApi = MoreVerticalIconApiImport;
var Dragging = DraggingImport;
var Dragging2 = DraggingImport2;
var ModelCapabilityIndicatorsApi = ModelCapabilityIndicatorsApiImport;
var SortableItemApi = SortableItemApiImport;
var SunIconApi = SunIconApiImport;
var SlidersIconApi = SlidersIconApiImport;
function ShowCustomParamsIndicatorShowLimitsIndicatorView({
  showCustomParamsIndicator,
  showLimitsIndicator,
  className
}) {
  let {
    _: i
  } = (0, LinguiReact.z)();
  return showCustomParamsIndicator || showLimitsIndicator ? <div className={(0, ChatUtilitiesApi.joinClassNames)("flex items-center gap-2", className)}>
      {[showCustomParamsIndicator ? <span className={"inline-flex shrink-0 text-orange-600"} data-tooltip-id={"global"} data-tooltip-content={i({
      id: "x8gUnR"
    })}>
            {<SlidersIcon className={"h-3 w-3"} />}
          </span> : null, showLimitsIndicator ? <span className={"inline-flex shrink-0 text-slate-400"} data-tooltip-id={"global"} data-tooltip-content={i({
      id: "FWdNXB"
    })}>
            {<SunIcon className={"h-3 w-3"} />}
          </span> : null]}
    </div> : null;
}
var LazyRenderContainerApi = LazyRenderContainerApiImport;
let eE = {
  id: "fWsBTs"
};
import { ModelList } from "./ModelsParts/ModelList.jsx";
var DialogApi = DialogApiImport;
var InteractionHooksApi = InteractionHooksApiImport;
import { ModelSettingsOverrideGlobalToggleView } from "./ModelsParts/ModelSettingsOverrideGlobalToggleView.jsx";
let useModelsSettings = (0, LocalStateApi.f)("useModelsSettings");
function ModelInfoView({
  modelInfo
}) {
  let s = modelInfo.id,
    [modelsSettings, setModelsSettings] = useModelsSettings({}),
    i = modelsSettings?.[s];
  return <ModelSettingsOverrideGlobalToggleView modelInfo={modelInfo} modelSettings={i} onUpdate={e => {
    setModelsSettings(t => ({
      ...t,
      [s]: {
        ...t?.[s],
        ...e
      }
    }));
  }} key={s} />;
}
var ProviderSettingsHookApi = ProviderSettingsHookApiImport;
var ModelResponseApi = ModelResponseApiImport;
var ProhibitedAndGridIconsSection1 = ProhibitedAndGridIconsSection1Import;
var SettingsGearIconApi = SettingsGearIconApiImport;
var ProviderSettingsSection2 = ProviderSettingsSection2Import;
var ProviderSettingsSection3 = ProviderSettingsSection3Import;
import { ProviderSettingsDialogView } from "./ModelsParts/ProviderSettingsDialogView.jsx";
import { ProviderSettingsProviderListView } from "./ModelsParts/ProviderSettingsProviderListView.jsx";
let useDefaultModel2 = (0, LocalStateApi.f)("useDefaultModel");
let useCustomModels = (0, LocalStateApi.f)("useCustomModels");
let useModelsSettings2 = (0, LocalStateApi.f)("useModelsSettings");
let useProviderSettings = (0, LocalStateApi.f)("useProviderSettings");
ModelsApi = {
  default: function ({}) {
    let serverHostConfig = (0, ChatRuntimeContextApi.s)().serverHostConfig,
      i = serverHostConfig.managed && serverHostConfig.externalAuthConfig?.type !== "setapp",
      {
        allModels,
        installedModels,
        setUserInstalledModelIDs,
        getAvailableDefaultModel,
        getModelInfo
      } = (0, InstalledModelsHookApi.f)(),
      {
        providers,
        getProviderInfoByID,
        checkProviderConfigured,
        getProviderSettingsByID,
        getProviderWithSettingsByID
      } = (0, ProviderSettingsHookApi.f)(),
      {
        createGenerator
      } = (0, ModelResponseApi.f)(),
      b = (0, React.useMemo)(() => {
        let e = [{
          id: "model-list",
          label: LinguiCore.f._({
            id: "__nm2_"
          })
        }];
        return i || e.push({
          id: "api-keys",
          label: LinguiCore.f._({
            id: "5h8ooz"
          })
        }), e.push({
          id: "global-settings",
          label: LinguiCore.f._({
            id: "qENI8q"
          })
        }), e;
      }, [i]),
      [providerSettings, setProviderSettings] = useProviderSettings({}),
      [selectedProviderID, setSelectedProviderID] = (0, React.useState)("all"),
      [defaultModel2, setDefaultModel2] = useDefaultModel2(ChatUtilitiesApi.defaultModelId),
      [modelsSettings2, setModelsSettings2] = useModelsSettings2({}),
      T = (0, React.useMemo)(() => getAvailableDefaultModel(), [getAvailableDefaultModel]),
      [selectedModelID, setSelectedModelID] = (0, React.useState)(T),
      [customModels, setCustomModels] = useCustomModels([]),
      [U, _] = (0, React.useState)(false),
      [customModel, setCustomModel] = (0, React.useState)(null),
      [selectedTab, setSelectedTab] = (0, React.useState)(b[0]),
      H = (0, ChatUtilitiesApi.isChatFeatureEnabled)("customModels", serverHostConfig.chatFeatures),
      V = (0, ChatUtilitiesApi.isChatFeatureEnabled)("modelParametersSettings", serverHostConfig.chatFeatures),
      J = !!serverHostConfig?.useDefaultModelSettings,
      G = Object.entries(modelsSettings2).filter(([e, t]) => t?.overrideGlobalParams).map(([e]) => e),
      q = (0, React.useMemo)(() => {
        let e = allModels.filter(e => !e.deprecated || e.installed),
          t = e.reduce((e, t) => {
            let s = t.providerID && getProviderInfoByID(t.providerID) ? t.providerID : ProviderCatalogApi.T.id;
            return e[s] || (e[s] = []), e[s].push(t), e;
          }, {});
        return t.all = e, t;
      }, [allModels, getProviderInfoByID]),
      Q = (0, React.useMemo)(() => Object.fromEntries(Object.entries(q).map(([e, t]) => [e, t.length])), [q]),
      X = (0, React.useMemo)(() => {
        let e = installedModels.reduce((e, t) => {
          let s = t.providerID && getProviderInfoByID(t.providerID) ? t.providerID : ProviderCatalogApi.T.id;
          return e[s] = (e[s] || 0) + 1, e;
        }, {});
        return e.all = installedModels.length, e;
      }, [installedModels, getProviderInfoByID]),
      $ = (0, React.useMemo)(() => i ? providers.filter(e => q[e.id]?.length) : providers, [i, providers, q]),
      ee = async ({
        providerID,
        settings = {}
      }) => {
        let s = getProviderInfoByID(providerID),
          l = (0, ProviderCatalogApi.e)({
            providerInfo: s,
            settingValues: (0, ProviderCatalogApi.N)({
              settingDefinitions: s.settingDefinitions,
              settingsValues: {
                ...(getProviderSettingsByID(providerID) || {}),
                ...settings
              }
            })
          }),
          i = createGenerator({
            getProviderWithSettingsByID: t => t === providerID ? l : getProviderWithSettingsByID(t)
          });
        try {
          await (0, ProviderCatalogApi.h)({
            providerInfoWithSettings: l,
            testModel: ({
              modelID
            }) => i.getFirstResponseMessage({
              model: modelID,
              historyMessages: [{
                role: "user",
                content: "Hello"
              }]
            })
          });
        } catch (error) {
          throw Error(error?.message || LinguiCore.f._({
            id: "7zzUYe"
          }));
        }
      },
      et = async ({
        providerID,
        settings,
        shouldTest
      }) => {
        shouldTest && (await ee({
          providerID,
          settings
        })), setProviderSettings(s => ({
          ...s,
          [providerID]: {
            ...s[providerID],
            ...settings
          }
        }));
      };
    return renderModelsTabContent({
      LinguiReact,
      H,
      ThemedButtonApi,
      _,
      TabBarApi,
      b,
      selectedTab,
      setSelectedTab,
      selectedModelID,
      setSelectedModelID,
      i,
      ChatUtilitiesApi,
      $,
      selectedProviderID,
      setSelectedProviderID,
      Q,
      X,
      providerSettings,
      checkProviderConfigured,
      et,
      ee,
      defaultModel2,
      q,
      setUserInstalledModelIDs,
      setCustomModels,
      G,
      setCustomModel,
      customModels,
      setDefaultModel2,
      UuidUtilitiesApi,
      modelsSettings2,
      setModelsSettings2,
      allModels,
      J,
      V,
      LinguiCore,
      ModelInfoView,
      getModelInfo,
      ProviderSettingsApi,
      serverHostConfig,
      DialogApi,
      U,
      customModel
    });
  }
};
export { ModelsApi };
export { LinguiReact, SearchInputApi, LabeledCheckboxApi, UuidUtilitiesApi, ChatUtilitiesApi, O, GeminiRequestAdapterApi, I, OpenAIChatCompletionsAdapterSection1, EndpointReachabilityCheckApi, L, P, D, LabeledToggleSwitchApi, ChatStorageSection10, RadialSpinnerIconApi, SidebarIconButtonApi, ProhibitedAndGridIconsApi, WarningTriangleIconApi, ExternalLinkIconApi, ImageUploaderApi, TabBarApi, T, ReactIconsLargeSolidPackApi, SecretInputApi, E, ReactIconsMediumPackApi, ConfirmationButtonApi, U, ThemedButtonApi, LoadingSpinnerApi, useDefaultModel, useDefaultSystemMessage, useStreaming, DefaultModelParametersHookApi, ChatRuntimeContextApi, InstalledModelsHookApi, ModelSelectorApi, LinguiCore, ConfigurableToggleSwitchApi, ModelParametersEditorApi, ProviderCatalogApi, WidthHeightView2, ArrowUpIconApi, HistoryRefreshIconApi, WidthHeightView, PuzzlePieceIconApi, EyeIconApi, UserOutlineIconApi, PlayIconApi, RadialIndicatorIconApi, ClockHistoryIconApi, ModelAndProviderIconsApi, CheckIconApi, ej, EditPencilIconApi, OverlappingSquaresIconApi, TrashIconApi, HeadlessuiReact, ChevronDownIconApi, MinusIconApi, ChatStorageSection13, CloseIconApi, ClipboardCheckIconApi, ClipboardIconApi, ReactHotToast, eE, WidthHeightView3, MoreVerticalIconApi, ListLayoutIconApi, SidebarIconButtonSection1, Dragging2, DndKitSortable, SortableItemApi, LazyRenderContainerApi, ModelCapabilityIndicatorsApi, ShowCustomParamsIndicatorShowLimitsIndicatorView, Dragging, InteractionHooksApi, ProviderSettingsSection3, DialogApi, ProviderSettingsSection2, ProhibitedAndGridIconsSection1, SettingsGearIconApi };
