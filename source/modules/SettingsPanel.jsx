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
import { ThemeApi as ThemeApiImport } from "./Theme.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "./state/ApplicationConstants.jsx";
import { LocalStateApi as LocalStateApiImport } from "./LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { SidebarThemeHookApi as SidebarThemeHookApiImport } from "./state/SidebarThemeHook.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import { ConfirmationButtonApi as ConfirmationButtonApiImport } from "./ui/ConfirmationButton.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ConfigurableToggleSwitchApi as ConfigurableToggleSwitchApiImport } from "./ui/ConfigurableToggleSwitch.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import { InstalledModelsHookApi as InstalledModelsHookApiImport } from "./providers/InstalledModelsHook.jsx";
import { ChevronRightIconApi as ChevronRightIconApiImport } from "./icons/ChevronRightIcon.jsx";
import { LinkedDeviceManagementApi as LinkedDeviceManagementApiImport } from "./account/LinkedDeviceManagement.jsx";
import { WifiIconApi as WifiIconApiImport } from "./icons/WifiIcon.jsx";
import { ModularGridIconApi as ModularGridIconApiImport } from "./icons/ModularGridIcon.jsx";
import { McpConnectorProviderApi as McpConnectorProviderApiImport } from "./plugins/McpConnectorProvider.jsx";
import { MountEffectHookApi as MountEffectHookApiImport } from "./ui/MountEffectHook.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "./ui/ThemedButton.jsx";
import { CheckIconApi as CheckIconApiImport } from "./icons/CheckIcon.jsx";
import { HammerIconApi as HammerIconApiImport } from "./icons/HammerIcon.jsx";
import { EditPencilIconApi as EditPencilIconApiImport } from "./icons/EditPencilIcon.jsx";
import { ChatStorageSection12 as ChatStorageSection12Import } from "./ChatStorage.jsx";
import { ChatStorageSection10 as ChatStorageSection10Import } from "./ChatStorage.jsx";
import { CloseIconApi as CloseIconApiImport } from "./icons/CloseIcon.jsx";
import { SkillArchiveUtilitiesApi as SkillArchiveUtilitiesApiImport } from "./agents/SkillArchiveUtilities.jsx";
import { DialogApi as DialogApiImport } from "./Dialog.jsx";
import { McpSetupPanelApi as McpSetupPanelApiImport } from "./plugins/McpSetupPanel.jsx";
import { AccountSecuritySectionApi as AccountSecuritySectionApiImport } from "./account/AccountSecuritySection.jsx";
import { ChevronDownIconApi as ChevronDownIconApiImport } from "./icons/ChevronDownIcon.jsx";
import { SpeechVolumeSettingsApi as SpeechVolumeSettingsApiImport } from "./audio/SpeechVolumeSettings.jsx";
import { StorageDebugApi as StorageDebugApiImport } from "./StorageDebug.jsx";
import { LocalizedFileSizeFormatterApi as LocalizedFileSizeFormatterApiImport } from "./attachments/LocalizedFileSizeFormatter.jsx";
import { AccountApi as AccountApiImport } from "./Account.jsx";
import { RecordingApi as RecordingApiImport } from "./Recording.jsx";
import { HostedUserProviderApi as HostedUserProviderApiImport } from "./account/HostedUserProvider.jsx";
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { ReactIconsMediumPackApi as ReactIconsMediumPackApiImport } from "./icons/ReactIconsMediumPack.jsx";
import * as ReactIconsPackage from "react-icons";
const ReactIconsImport = {
  f: ReactIconsPackage["GenIcon"]
};
import { CloudOutlineIconApi as CloudOutlineIconApiImport } from "./icons/CloudOutlineIcon.jsx";
import { CommandKeyIconApi as CommandKeyIconApiImport } from "./icons/CommandKeyIcon.jsx";
import { DatabaseIconApi as DatabaseIconApiImport } from "./icons/DatabaseIcon.jsx";
import { SettingsGearIconApi as SettingsGearIconApiImport } from "./icons/SettingsGearIcon.jsx";
import { SunIconApi as SunIconApiImport } from "./icons/SunIcon.jsx";
import { LockIconApi as LockIconApiImport } from "./icons/LockIcon.jsx";
import { ModelContextProtocolIconApi as ModelContextProtocolIconApiImport } from "./icons/ModelContextProtocolIcon.jsx";
import { MicrophoneIconApi as MicrophoneIconApiImport } from "./icons/MicrophoneIcon.jsx";
import { QuotationAndChatIconsApi as QuotationAndChatIconsApiImport } from "./icons/QuotationAndChatIcons.jsx";
import { QuotationAndChatIconsSection1 as QuotationAndChatIconsSection1Import } from "./icons/QuotationAndChatIcons.jsx";
import { PaletteIconApi as PaletteIconApiImport } from "./icons/PaletteIcon.jsx";
import { PuzzlePieceIconApi as PuzzlePieceIconApiImport } from "./icons/PuzzlePieceIcon.jsx";
import { UserOutlineIconApi as UserOutlineIconApiImport } from "./icons/UserOutlineIcon.jsx";
import * as DateFnsPackage from "date-fns";
const DateFnsImport = {
  f: DateFnsPackage["format"]
};
import { InstalledPluginsHookApi as InstalledPluginsHookApiImport } from "./plugins/InstalledPluginsHook.jsx";
import { UserCharactersHookApi as UserCharactersHookApiImport } from "./agents/UserCharactersHook.jsx";
import { SyncResponseParserSection1 as SyncResponseParserSection1Import } from "./state/SyncResponseParser.jsx";
import * as FastJsonStableStringifyPackage from "fast-json-stable-stringify";
const FastJsonStableStringifyImport = FastJsonStableStringifyPackage;
import { ChatStorageSection17 as ChatStorageSection17Import } from "./ChatStorage.jsx";
import { ReactIconsLargeSolidPackApi as ReactIconsLargeSolidPackApiImport } from "./icons/ReactIconsLargeSolidPack.jsx";
import * as JszipPackage from "jszip";
const JszipImport = JszipPackage;
import { PresignedResourceFetchApi as PresignedResourceFetchApiImport } from "./attachments/PresignedResourceFetch.jsx";
import { SyncBlobPresigningApi as SyncBlobPresigningApiImport } from "./attachments/SyncBlobPresigning.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "./ChatStorage.jsx";
import { ChatStorageSection6 as ChatStorageSection6Import } from "./ChatStorage.jsx";
import { ChatUtilitiesSection2 as ChatUtilitiesSection2Import } from "./ChatUtilities.jsx";
import * as ObjectSizeofPackage from "object-sizeof";
const ObjectSizeofImport = ObjectSizeofPackage;
import { DefaultModelParametersHookApi as DefaultModelParametersHookApiImport } from "./providers/DefaultModelParametersHook.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "./state/UuidUtilities.jsx";
import { ObjectPathPatcherApi as ObjectPathPatcherApiImport } from "./ui/ObjectPathPatcher.jsx";
import { InlineErrorMessageApi as InlineErrorMessageApiImport } from "./ui/InlineErrorMessage.jsx";
import { UsageLimitUtilitiesSection1 as UsageLimitUtilitiesSection1Import } from "./providers/UsageLimitUtilities.jsx";
import { SidebarIconButtonSection1 as SidebarIconButtonSection1Import } from "./ui/SidebarIconButton.jsx";
let SettingsPanelApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var ThemeApi = ThemeApiImport;
var ApplicationConstantsApi = ApplicationConstantsApiImport;
var LocalStateApi = LocalStateApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var SidebarThemeHookApi = SidebarThemeHookApiImport;
let useSidebarColorHue = (0, LocalStateApi.f)("useSidebarColorHue");
let useCompactSidebarLine = (0, LocalStateApi.f)("useCompactSidebarLine");
let useFontSize = (0, LocalStateApi.f)("useFontSize");
let useContentWidth = (0, LocalStateApi.f)("useContentWidth");
import { SettingsAppearanceThemeSelectView } from "./SettingsPanelParts/SettingsAppearanceThemeSelectView.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ConfirmationButtonApi = ConfirmationButtonApiImport;
var React = ReactImport;
let useExtensionURLs = (0, LocalStateApi.f)("useExtensionURLs");
import { SettingsExtensionsLearnMoreLinkView } from "./SettingsPanelParts/SettingsExtensionsLearnMoreLinkView.jsx";
var ConfigurableToggleSwitchApi = ConfigurableToggleSwitchApiImport;
let useSearchEngine = (0, LocalStateApi.f)("useSearchEngine");
let useSoundMode = (0, LocalStateApi.f)("useSoundMode");
let useEnterToSend = (0, LocalStateApi.f)("useEnterToSend");
let useReopenPreviousChat = (0, LocalStateApi.f)("useReopenPreviousChat");
let useAutoArchiveOldChats = (0, LocalStateApi.f)("useAutoArchiveOldChats");
let useAutoDeleteArchivedChats = (0, LocalStateApi.f)("useAutoDeleteArchivedChats");
let useQueueDelaySeconds = (0, LocalStateApi.f)("useQueueDelaySeconds");
import { SettingsGeneralSoundNotificationsToggleView } from "./SettingsPanelParts/SettingsGeneralSoundNotificationsToggleView.jsx";
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var InstalledModelsHookApi = InstalledModelsHookApiImport;
var ChevronRightIconApi = ChevronRightIconApiImport;
import { SettingsTitleGenerationModelSelectView } from "./SettingsPanelParts/SettingsTitleGenerationModelSelectView.jsx";
import { SettingsContextSummaryResetButtonView } from "./SettingsPanelParts/SettingsContextSummaryResetButtonView.jsx";
import { SettingsFinalizeResponseResetButtonView } from "./SettingsPanelParts/SettingsFinalizeResponseResetButtonView.jsx";
import { SettingsInternalPromptsSideChatModelSelectView } from "./SettingsPanelParts/SettingsInternalPromptsSideChatModelSelectView.jsx";
let useAutomaticTitle = (0, LocalStateApi.f)("useAutomaticTitle");
let useTitleGenerationSettings = (0, LocalStateApi.f)("useTitleGenerationSettings");
let useContextSummarySettings = (0, LocalStateApi.f)("useContextSummarySettings");
let useFinalizeResponseSettings = (0, LocalStateApi.f)("useFinalizeResponseSettings");
let useSideChatSettings = (0, LocalStateApi.f)("useSideChatSettings");
import { SettingsPanelView } from "./SettingsPanelParts/SettingsPanelView.jsx";
var LinkedDeviceManagementApi = LinkedDeviceManagementApiImport;
var WifiIconApi = WifiIconApiImport;
var ModularGridIconApi = ModularGridIconApiImport;
var McpConnectorProviderApi = McpConnectorProviderApiImport;
var MountEffectHookApi = MountEffectHookApiImport;
var ThemedButtonApi = ThemedButtonApiImport;
var CheckIconApi = CheckIconApiImport;
var HammerIconApi = HammerIconApiImport;
var EditPencilIconApi = EditPencilIconApiImport;
var ChatStorageSection12 = ChatStorageSection12Import;
var ChatStorageSection10 = ChatStorageSection10Import;
var CloseIconApi = CloseIconApiImport;
var SkillArchiveUtilitiesApi = SkillArchiveUtilitiesApiImport;
let useDraftMCPServersJSON = (0, LocalStateApi.f)("useDraftMCPServersJSON");
let et = `{
  "mcpServers": {
    "my_mcp_server": {
      "command": "npx",
      "args": ["-y", "this is an example server - replace with your own "]
    }
  }
}`;
import { McpServersSetupConnectorButtonView } from "./SettingsPanelParts/McpServersSetupConnectorButtonView.jsx";
var DialogApi = DialogApiImport;
var McpSetupPanelApi = McpSetupPanelApiImport;
import { SettingsMcpSetupButtonView } from "./SettingsPanelParts/SettingsMcpSetupButtonView.jsx";
var AccountSecuritySectionApi = AccountSecuritySectionApiImport;
let useStreaming = (0, LocalStateApi.f)("useStreaming");
let useEnhancedRendering = (0, LocalStateApi.f)("useEnhancedRendering");
let useCustomNumberMessagesToLoad = (0, LocalStateApi.f)("useCustomNumberMessagesToLoad");
let useEnableFloatingToolbar = (0, LocalStateApi.f)("useEnableFloatingToolbar");
let useFloatingToolbarPosition = (0, LocalStateApi.f)("useFloatingToolbarPosition");
import { SettingsDisplayStreamToggleView } from "./SettingsPanelParts/SettingsDisplayStreamToggleView.jsx";
var ChevronDownIconApi = ChevronDownIconApiImport;
import { SettingsPanelView2 } from "./SettingsPanelParts/SettingsPanelView2.jsx";
var SpeechVolumeSettingsApi = SpeechVolumeSettingsApiImport;
var StorageDebugApi = StorageDebugApiImport;
var LocalizedFileSizeFormatterApi = LocalizedFileSizeFormatterApiImport;
import { StorageStatsReportToggleButtonView } from "./SettingsPanelParts/StorageStatsReportToggleButtonView.jsx";
var AccountApi = AccountApiImport;
var RecordingApi = RecordingApiImport;
var HostedUserProviderApi = HostedUserProviderApiImport;
var ReactHotToast = ReactHotToastImport;
var ReactIconsMediumPackApi = ReactIconsMediumPackApiImport;
var ReactIcons = ReactIconsImport;
function eO(e) {
  return (0, ReactIcons.f)({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "currentColor"
    },
    child: [{
      tag: "path",
      attr: {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M13.5 1.5L15 0h7.5L24 1.5V9l-1.5 1.5H15L13.5 9V1.5zm1.5 0V9h7.5V1.5H15zM0 15V6l1.5-1.5H9L10.5 6v7.5H18l1.5 1.5v7.5L18 24H1.5L0 22.5V15zm9-1.5V6H1.5v7.5H9zM9 15H1.5v7.5H9V15zm1.5 7.5H18V15h-7.5v7.5z"
      },
      child: []
    }]
  })(e);
}
var CloudOutlineIconApi = CloudOutlineIconApiImport;
var CommandKeyIconApi = CommandKeyIconApiImport;
var DatabaseIconApi = DatabaseIconApiImport;
var SettingsGearIconApi = SettingsGearIconApiImport;
var SunIconApi = SunIconApiImport;
var LockIconApi = LockIconApiImport;
var ModelContextProtocolIconApi = ModelContextProtocolIconApiImport;
var MicrophoneIconApi = MicrophoneIconApiImport;
var QuotationAndChatIconsApi = QuotationAndChatIconsApiImport;
var QuotationAndChatIconsSection1 = QuotationAndChatIconsSection1Import;
var PaletteIconApi = PaletteIconApiImport;
var PuzzlePieceIconApi = PuzzlePieceIconApiImport;
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...l
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
      {<g fill={"currentColor"}>
          {[<path d={"M14.25 6.7083V4.25C14.25 3.145 13.355 2.25 12.25 2.25H4.75C3.645 2.25 2.75 3.145 2.75 4.25V13.25C2.75 14.355 3.645 15.25 4.75 15.25"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M8.25 11.75H10.25L13.25 9.5V17L10.25 14.75H8.25C7.698 14.75 7.25 14.302 7.25 13.75V12.75C7.25 12.198 7.698 11.75 8.25 11.75Z"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M15.75 10.813C16.507 11.358 17 12.246 17 13.25C17 14.254 16.507 15.142 15.75 15.687"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M5.75 5.25H11.25"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M5.75 8.25H9"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
        </g>}
    </svg>;
}
var UserOutlineIconApi = UserOutlineIconApiImport;
var eR = LinguiCore;
var DateFns = DateFnsImport;
var InstalledPluginsHookApi = InstalledPluginsHookApiImport;
var UserCharactersHookApi = UserCharactersHookApiImport;
var SyncResponseParserSection1 = SyncResponseParserSection1Import;
var FastJsonStableStringify = FastJsonStableStringifyImport;
var ChatStorageSection17 = ChatStorageSection17Import;
var ReactIconsLargeSolidPackApi = ReactIconsLargeSolidPackApiImport;
function SettingsArchivedChatsViewButtonView({
  onViewArchivedChats
}) {
  return <div className={"my-4"}>
      {[<h3 className={"text-xl font-bold"}>{<LinguiReact.O id={"-Lpf4M"} />}</h3>, <button data-element-id={"settings-archived-chats-view-button"} type={"button"} className={"mt-3 inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors"} onClick={onViewArchivedChats}>
          {[<ReactIconsLargeSolidPackApi.E className={"me-2 h-4 w-4 text-white group-hover:text-white"} aria-hidden={"true"} />, <span>{<LinguiReact.O id={"f9_4E5"} />}</span>]}
        </button>]}
    </div>;
}
var Jszip = JszipImport;
class eQ {
  constructor(e = {}) {
    this.zip = new Jszip.default(), this.pendingFiles = [], this.fileCount = 0, this.batchSize = e.batchSize || 10, this.filename = e.filename || `download_${Date.now()}.zip`, this.metadata = {}, this.includeMetadata = false !== e.includeMetadata;
  }
  queueFile(e, t, s = {}) {
    return "string" != typeof t || e.includes(".") || (e = `${e}.txt`), this.pendingFiles.push({
      path: e,
      contentProvider: t,
      options: s
    }), this;
  }
  async _processBatch() {
    let e = this.pendingFiles.splice(0, this.batchSize);
    for (let t of e) try {
      let e = "function" == typeof t.contentProvider ? await t.contentProvider() : t.contentProvider;
      if (null == e) continue;
      let s = t.options.mimeType || "application/octet-stream";
      e instanceof Blob && (s = e.type || s);
      let a = null;
      e instanceof File && (a = e.lastModified), this.metadata[t.path] = {
        type: s,
        size: e.size || ("string" == typeof e ? e.length : 0),
        lastModified: a || Date.now()
      };
      let l = t.path.split("/"),
        i = l.pop(),
        n = this.zip;
      for (let e of l) e && (n = n.folder(e));
      let r = {
        compression: t.options.compression || "DEFLATE",
        compressionOptions: {
          level: t.options.compressionLevel || 1
        }
      };
      "string" == typeof e ? (r.binary = false, t.options.compressionLevel || (r.compressionOptions.level = 6), this.metadata[t.path].type = t.options.mimeType || "text/plain") : "object" != typeof e || e instanceof Blob || e instanceof ArrayBuffer ? e instanceof Blob ? (r.binary = true, this._isCompressedType(s) && (r.compression = "STORE")) : e instanceof ArrayBuffer || e instanceof Uint8Array ? r.binary = true : (e = String(e), r.binary = false, this.metadata[t.path].type = "text/plain") : (e = JSON.stringify(e, null, 2), r.binary = false, t.options.compressionLevel || (r.compressionOptions.level = 6), this.metadata[t.path].type = "application/json"), n.file(i, e, r), this.fileCount++;
    } catch (error) {
      console.error(`Error processing file ${t.path}:`, error);
    }
    return e.length;
  }
  async generateZipStreaming(e) {
    let t = this.pendingFiles.length,
      s = 0;
    for (; this.pendingFiles.length > 0;) s += await this._processBatch(), e && e({
      phase: "processing",
      processed: s,
      total: t,
      percentage: Math.round(s / t * 100)
    });
    return this.includeMetadata && Object.keys(this.metadata).length > 0 && this.zip.file("metadata.json", JSON.stringify(this.metadata, null, 2), {
      compression: "DEFLATE",
      compressionOptions: {
        level: 6
      }
    }), e && e({
      phase: "generating",
      percentage: 0
    }), await this.zip.generateAsync({
      type: "blob",
      compression: "DEFLATE",
      compressionOptions: {
        level: 1
      },
      streamFiles: true
    }, t => {
      e && e({
        phase: "generating",
        percentage: Math.round(t.percent)
      });
    });
  }
  async download({
    filename,
    onProgress
  }) {
    let s = await this.generateZipStreaming(onProgress),
      a = URL.createObjectURL(s),
      l = document.createElement("a");
    l.href = a, l.download = filename || this.filename, document.body.appendChild(l), l.click(), document.body.removeChild(l), setTimeout(() => URL.revokeObjectURL(a), 1e3);
  }
  _isCompressedType(e) {
    return ["image/jpeg", "image/png", "image/webp", "video/mp4", "video/webm", "audio/mp3", "audio/mpeg", "application/zip", "application/pdf"].includes(e);
  }
  getMetadata() {
    return {
      ...this.metadata
    };
  }
}
var PresignedResourceFetchApi = PresignedResourceFetchApiImport;
var SyncBlobPresigningApi = SyncBlobPresigningApiImport;
var ChatStorageSection8 = ChatStorageSection8Import;
var ChatStorageSection6 = ChatStorageSection6Import;
var ChatUtilitiesSection2 = ChatUtilitiesSection2Import;
var ObjectSizeof = ObjectSizeofImport;
var DefaultModelParametersHookApi = DefaultModelParametersHookApiImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var ObjectPathPatcherApi = ObjectPathPatcherApiImport;
let e7 = {
  id: "_nDSZq"
};
let e3 = "delete all";
let useFolderList = (0, LocalStateApi.f)("useFolderList");
let useExportSelections = (0, LocalStateApi.f)("useExportSelections");
let useKeyboardShortcuts = (0, LocalStateApi.f)("useKeyboardShortcuts");
let useDefaultModel = (0, LocalStateApi.f)("useDefaultModel");
let useDefaultSystemMessage = (0, LocalStateApi.f)("useDefaultSystemMessage");
let useStreaming2 = (0, LocalStateApi.f)("useStreaming");
let useAutomaticTitle2 = (0, LocalStateApi.f)("useAutomaticTitle");
let useSuggestKeywords = (0, LocalStateApi.f)("useSuggestKeywords");
let useSearchEngine2 = (0, LocalStateApi.f)("useSearchEngine");
let useUserProfiles = (0, LocalStateApi.f)("useUserProfiles");
let useCustomModels = (0, LocalStateApi.f)("useCustomModels");
let useLatestSeenUpdate = (0, LocalStateApi.f)("useLatestSeenUpdate");
let useHiddenButtons = (0, LocalStateApi.f)("useHiddenButtons");
let useActionButtonsLabel = (0, LocalStateApi.f)("useActionButtonsLabel");
let useCustomSearchEngineID = (0, LocalStateApi.f)("useCustomSearchEngineID");
let useCustomSearchAPIKey = (0, LocalStateApi.f)("useCustomSearchAPIKey");
let useUserPluginSettings = (0, LocalStateApi.f)("useUserPluginSettings");
let usePluginPresets = (0, LocalStateApi.f)("usePluginPresets");
let useCharacterSettings = (0, LocalStateApi.f)("useCharacterSettings");
let usePromptSettings = (0, LocalStateApi.f)("usePromptSettings");
let useUserInstalledModelIDs = (0, LocalStateApi.f)("useUserInstalledModelIDs");
let tj = [{
  id: "chats",
  label: <LinguiReact.O id={"8Q-lLG"} />
}, {
  id: "folders",
  label: <LinguiReact.O id={"HSh8u_"} />
}, {
  id: "prompts",
  label: <LinguiReact.O id={"Qmr3jO"} />
}, {
  id: "characters",
  label: <LinguiReact.O id={"8Uv5e6"} />
}, {
  id: "plugins",
  label: <LinguiReact.O id={"ohUJJM"} />
}, {
  id: "profile",
  label: <LinguiReact.O id={"vrQQgz"} />
}, {
  id: "preferences",
  label: <LinguiReact.O id={"Q6hhn8"} />
}, {
  id: "modelSettings",
  label: <LinguiReact.O id={"VdtyvK"} />
}, {
  id: "keyboardShortcuts",
  label: <LinguiReact.O id={"h7MgpO"} />
}, {
  id: "customModels",
  label: <LinguiReact.O id={"4OzRwX"} />
}, {
  id: "attachments",
  label: <LinguiReact.O id={"w_Sphq"} />
}];
let tv = [{
  section: "chats",
  data: ["chats"]
}, {
  section: "attachments",
  data: []
}, {
  section: "folders",
  data: ["folders"]
}, {
  section: "prompts",
  data: ["userPrompts", "promptSettings"]
}, {
  section: "characters",
  data: ["userCharacters", "characterSettings"]
}, {
  section: "plugins",
  data: ["installedPlugins", "customSearchEngineID", "customSearchAPIKey", "userPluginSettings", "pluginPresets"]
}, {
  section: "profile",
  data: ["userProfiles"]
}, {
  section: "preferences",
  data: ["hiddenButtons", "actionButtonsLabel", "streaming", "automaticTitle", "suggestKeywords", "searchEngine"]
}, {
  section: "modelSettings",
  data: ["defaultModel", "defaultSystemMessage", "defaultModelParameters", "modelIDsOrder", "hiddenModelIDs"]
}, {
  section: "keyboardShortcuts",
  data: ["keyboardShortcuts"]
}, {
  section: "customModels",
  data: ["customModels"]
}];
let ty = async e => {
  let t = new Map(),
    s = ({
      blobID,
      metadata,
      sync,
      path: path2
    }) => {
      let i = t.get(blobID);
      if (i) {
        i.metadata = i.metadata || metadata, i.sync = i.sync?.url ? i.sync : sync, i.blobPaths.push(path2);
        return;
      }
      let n = {
        localBlobID: (0, UuidUtilitiesApi.f)(),
        metadata,
        sync,
        blobPaths: [path2]
      };
      t.set(blobID, n);
    };
  Array.isArray(e.chats) && e.chats.forEach((e, t) => {
    (0, ChatStorageSection6.U)(e).forEach(e => {
      let blobID = e.blobID;
      s({
        blobID,
        metadata: e.metadata,
        sync: {
          blobID,
          url: e.url,
          at: e.syncedAt
        },
        path: ["chats", t, ...e.path]
      });
    });
  }), Array.isArray(e.userCharacters) && e.userCharacters.forEach((e, t) => {
    (e.trainingFiles || []).forEach((e, a) => {
      e?.sync?.blobID && s({
        blobID: e.sync.blobID,
        metadata: e.metadata,
        sync: e.sync,
        path: ["userCharacters", t, "trainingFiles", a]
      });
    });
  }), Array.isArray(e.folders) && e.folders.forEach((e, t) => {
    (e.settings?.files || []).forEach((e, a) => {
      e?.sync?.blobID && s({
        blobID: e.sync.blobID,
        metadata: e.metadata,
        sync: e.sync,
        path: ["folders", t, "settings", "files", a]
      });
    });
  });
  let a = Array.from(t.values()).map(e => e.sync).filter(e => e?.url && new URL(e.url).origin !== window.location.origin),
    l = new Map();
  return (await (0, SyncBlobPresigningApi.f)(a)).forEach(e => {
    l.set(e.blobID, e.url);
  }), Array.from(t.values()).map(e => ({
    ...e,
    sync: {
      ...e.sync,
      url: e.sync?.url && new URL(e.sync.url).origin === window.location.origin ? e.sync.url : l.get(e.sync?.blobID)
    }
  }));
};
import { DataSettings } from "./SettingsPanelParts/DataSettings.jsx";
let useKeyboardShortcuts2 = (0, LocalStateApi.f)("useKeyboardShortcuts");
let tk = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
import { SettingsShortcutsKeySelectView } from "./SettingsPanelParts/SettingsShortcutsKeySelectView.jsx";
var InlineErrorMessageApi = InlineErrorMessageApiImport;
let tS = {
  id: "fWsBTs"
};
var UsageLimitUtilitiesSection1 = UsageLimitUtilitiesSection1Import;
var SidebarIconButtonSection1 = SidebarIconButtonSection1Import;
let tE = "font-semibold px-3 py-3.5 text-sm text-slate-900 dark:text-white";
import { EntityView } from "./SettingsPanelParts/EntityView.jsx";
import { EntityRuleView } from "./SettingsPanelParts/EntityRuleView.jsx";
import { AdminLimitsProgressListView } from "./SettingsPanelParts/AdminLimitsProgressListView.jsx";
import { UserIDView } from "./SettingsPanelParts/UserIDView.jsx";
import { UserDataStoreRefOnStartChangeApparanceSettingsView } from "./SettingsPanelParts/UserDataStoreRefOnStartChangeApparanceSettingsView.jsx";
SettingsPanelApi = {
  default: function ({
    hostConfig,
    onStartChangeApparanceSettings,
    chats,
    onImportData,
    setOpenSidebarColorPopup,
    onOpenManageSharedLinks,
    showManageSharedLinks,
    licensePayload,
    allowCloudSubscription,
    licenseError,
    verifyLicenseKey,
    onBuyOrUpgrade,
    onViewArchivedChats,
    onPluginShortcutClick,
    userDataStoreRef,
    onNavigateToKB
  }) {
    return <div className={"p-6 h-screen overflow-y-auto"}>
        {<UserDataStoreRefOnStartChangeApparanceSettingsView userDataStoreRef={userDataStoreRef} hostConfig={hostConfig} onStartChangeApparanceSettings={onStartChangeApparanceSettings} chats={chats} onImportData={onImportData} setOpenSidebarColorPopup={setOpenSidebarColorPopup} onOpenManageSharedLinks={onOpenManageSharedLinks} showManageSharedLinks={showManageSharedLinks} licensePayload={licensePayload} allowCloudSubscription={allowCloudSubscription} licenseError={licenseError} verifyLicenseKey={verifyLicenseKey} onBuyOrUpgrade={onBuyOrUpgrade} onViewArchivedChats={onViewArchivedChats} onPluginShortcutClick={onPluginShortcutClick} onNavigateToKB={onNavigateToKB} />}
      </div>;
  }
};
export { SettingsPanelApi };
export { ThemeApi, useSidebarColorHue, ChatUtilitiesApi, SidebarThemeHookApi, ApplicationConstantsApi, useCompactSidebarLine, useFontSize, useContentWidth, LinguiReact, useExtensionURLs, LinguiCore, LoadingSpinnerApi, ConfirmationButtonApi, useSearchEngine, useSoundMode, useEnterToSend, useReopenPreviousChat, useAutoArchiveOldChats, useAutoDeleteArchivedChats, useQueueDelaySeconds, ConfigurableToggleSwitchApi, useAutomaticTitle, useTitleGenerationSettings, useContextSummarySettings, useFinalizeResponseSettings, useSideChatSettings, InstalledModelsHookApi, ChatRuntimeContextApi, ChevronRightIconApi, McpConnectorProviderApi, useDraftMCPServersJSON, SkillArchiveUtilitiesApi, MountEffectHookApi, ThemedButtonApi, WifiIconApi, CloseIconApi, CheckIconApi, ChatStorageSection12, EditPencilIconApi, et, ChatStorageSection10, ModularGridIconApi, HammerIconApi, DialogApi, McpSetupPanelApi, useStreaming, useEnhancedRendering, useCustomNumberMessagesToLoad, useEnableFloatingToolbar, useFloatingToolbarPosition, ChevronDownIconApi, StorageDebugApi, LocalizedFileSizeFormatterApi, eR, SyncResponseParserSection1, UserCharactersHookApi, useFolderList, InstalledPluginsHookApi, useKeyboardShortcuts, useDefaultModel, useDefaultSystemMessage, DefaultModelParametersHookApi, useStreaming2, useAutomaticTitle2, useSuggestKeywords, useSearchEngine2, useUserProfiles, useCustomModels, useLatestSeenUpdate, useHiddenButtons, useActionButtonsLabel, useCustomSearchEngineID, useCustomSearchAPIKey, useUserPluginSettings, usePluginPresets, useCharacterSettings, usePromptSettings, useUserInstalledModelIDs, useExportSelections, HostedUserProviderApi, ChatStorageSection17, ReactIconsMediumPackApi, ChatUtilitiesSection2, e7, tj, tv, DateFns, eQ, ChatStorageSection8, ty, PresignedResourceFetchApi, ObjectPathPatcherApi, e3, SettingsArchivedChatsViewButtonView, useKeyboardShortcuts2, tk, UsageLimitUtilitiesSection1, tE, SidebarIconButtonSection1, tS, InlineErrorMessageApi, DatabaseIconApi, UserOutlineIconApi, AccountSecuritySectionApi, CloudOutlineIconApi, AccountApi, SunIconApi, LockIconApi, LinkedDeviceManagementApi, ReactHotToast, SettingsGearIconApi, QuotationAndChatIconsSection1, PaletteIconApi, CommandKeyIconApi, WidthHeightView, SpeechVolumeSettingsApi, MicrophoneIconApi, RecordingApi, ModelContextProtocolIconApi, QuotationAndChatIconsApi, eO, PuzzlePieceIconApi };
