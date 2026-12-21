import "react/jsx-runtime";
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
import "./Theme.jsx";
import "./state/ApplicationConstants.jsx";
import { LocalState_f } from "./LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import "./state/SidebarThemeHook.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import "./ui/ConfirmationButton.jsx";
import "react";
import "./ui/ConfigurableToggleSwitch.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import "./providers/InstalledModelsHook.jsx";
import "./icons/ChevronRightIcon.jsx";
import "./account/LinkedDeviceManagement.jsx";
import "./icons/WifiIcon.jsx";
import "./icons/ModularGridIcon.jsx";
import "./plugins/McpConnectorProvider.jsx";
import "./ui/MountEffectHook.jsx";
import "./ui/ThemedButton.jsx";
import "./icons/CheckIcon.jsx";
import "./icons/HammerIcon.jsx";
import "./icons/EditPencilIcon.jsx";
import "./icons/CloseIcon.jsx";
import "./agents/SkillArchiveUtilities.jsx";
import "./Dialog.jsx";
import "./plugins/McpSetupPanel.jsx";
import "./account/AccountSecuritySection.jsx";
import "./icons/ChevronDownIcon.jsx";
import "./audio/SpeechVolumeSettings.jsx";
import "./StorageDebug.jsx";
import "./attachments/LocalizedFileSizeFormatter.jsx";
import "./Account.jsx";
import "./Recording.jsx";
import "./account/HostedUserProvider.jsx";
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import "./icons/ReactIconsMediumPack.jsx";
import { GenIcon } from "react-icons";
import "./icons/CloudOutlineIcon.jsx";
import "./icons/CommandKeyIcon.jsx";
import "./icons/DatabaseIcon.jsx";
import "./icons/SettingsGearIcon.jsx";
import "./icons/SunIcon.jsx";
import "./icons/LockIcon.jsx";
import "./icons/ModelContextProtocolIcon.jsx";
import "./icons/MicrophoneIcon.jsx";
import "./icons/QuotationAndChatIcons.jsx";
import "./icons/PaletteIcon.jsx";
import "./icons/PuzzlePieceIcon.jsx";
import "./icons/UserOutlineIcon.jsx";
import * as DateFnsPackage from "date-fns";
const DateFnsImport = {
  f: DateFnsPackage["format"]
};
import "./plugins/InstalledPluginsHook.jsx";
import "./agents/UserCharactersHook.jsx";
import "./state/SyncResponseParser.jsx";
import "fast-json-stable-stringify";
import { ReactIconsLargeSolidPack_E } from "./icons/ReactIconsLargeSolidPack.jsx";
import * as Jszip from "jszip";
import { PresignedResourceFetchApi as PresignedResourceFetchApiImport } from "./attachments/PresignedResourceFetch.jsx";
import { f as SyncBlobPresigning_f } from "./attachments/SyncBlobPresigning.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "./ChatStorage.jsx";
import { ChatStorage_U } from "./ChatStorage.jsx";
import "object-sizeof";
import "./providers/DefaultModelParametersHook.jsx";
import { UuidUtilities_f2 } from "./state/UuidUtilities.jsx";
import "./ui/ObjectPathPatcher.jsx";
import "./ui/InlineErrorMessage.jsx";
import { UsageLimitUtilitiesSection1 as UsageLimitUtilitiesSection1Import } from "./providers/UsageLimitUtilities.jsx";
import "./ui/SidebarIconButton.jsx";
let SettingsPanelApi;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let useSidebarColorHue = LocalState_f("useSidebarColorHue");
let useCompactSidebarLine = LocalState_f("useCompactSidebarLine");
let useFontSize = LocalState_f("useFontSize");
let useContentWidth = LocalState_f("useContentWidth");
import "./SettingsPanelParts/SettingsAppearanceThemeSelectView.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
let useExtensionURLs = LocalState_f("useExtensionURLs");
import "./SettingsPanelParts/SettingsExtensionsLearnMoreLinkView.jsx";
let useSearchEngine = LocalState_f("useSearchEngine");
let useSoundMode = LocalState_f("useSoundMode");
let useEnterToSend = LocalState_f("useEnterToSend");
let useReopenPreviousChat = LocalState_f("useReopenPreviousChat");
let useAutoArchiveOldChats = LocalState_f("useAutoArchiveOldChats");
let useAutoDeleteArchivedChats = LocalState_f("useAutoDeleteArchivedChats");
let useQueueDelaySeconds = LocalState_f("useQueueDelaySeconds");
import "./SettingsPanelParts/SettingsGeneralSoundNotificationsToggleView.jsx";
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
import "./SettingsPanelParts/SettingsTitleGenerationModelSelectView.jsx";
import "./SettingsPanelParts/SettingsContextSummaryResetButtonView.jsx";
import "./SettingsPanelParts/SettingsFinalizeResponseResetButtonView.jsx";
import "./SettingsPanelParts/SettingsInternalPromptsSideChatModelSelectView.jsx";
let useAutomaticTitle = LocalState_f("useAutomaticTitle");
let useTitleGenerationSettings = LocalState_f("useTitleGenerationSettings");
let useContextSummarySettings = LocalState_f("useContextSummarySettings");
let useFinalizeResponseSettings = LocalState_f("useFinalizeResponseSettings");
let useSideChatSettings = LocalState_f("useSideChatSettings");
import "./SettingsPanelParts/SettingsPanelView.jsx";
let useDraftMCPServersJSON = LocalState_f("useDraftMCPServersJSON");
let et = `{
  "mcpServers": {
    "my_mcp_server": {
      "command": "npx",
      "args": ["-y", "this is an example server - replace with your own "]
    }
  }
}`;
import "./SettingsPanelParts/McpServersSetupConnectorButtonView.jsx";
import "./SettingsPanelParts/SettingsMcpSetupButtonView.jsx";
let useStreaming = LocalState_f("useStreaming");
let useEnhancedRendering = LocalState_f("useEnhancedRendering");
let useCustomNumberMessagesToLoad = LocalState_f("useCustomNumberMessagesToLoad");
let useEnableFloatingToolbar = LocalState_f("useEnableFloatingToolbar");
let useFloatingToolbarPosition = LocalState_f("useFloatingToolbarPosition");
import "./SettingsPanelParts/SettingsDisplayStreamToggleView.jsx";
import "./SettingsPanelParts/SettingsNavigation.jsx";
import "./SettingsPanelParts/StorageStatsReportToggleButtonView.jsx";
var ReactHotToast = ReactHotToastImport;
function eO(e) {
  return GenIcon({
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
var eR = LinguiCore;
var DateFns = DateFnsImport;
function SettingsArchivedChatsViewButtonView({
  onViewArchivedChats
}) {
  return <div className={"my-4"}>
      {[<h3 className={"text-xl font-bold"}>{<LinguiReact.O id={"-Lpf4M"} />}</h3>, <button data-element-id={"settings-archived-chats-view-button"} type={"button"} className={"mt-3 inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors"} onClick={onViewArchivedChats}>
          {[<ReactIconsLargeSolidPack_E className={"me-2 h-4 w-4 text-white group-hover:text-white"} aria-hidden={"true"} />, <span>{<LinguiReact.O id={"f9_4E5"} />}</span>]}
        </button>]}
    </div>;
}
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
var ChatStorageSection8 = ChatStorageSection8Import;
let e7 = {
  id: "_nDSZq"
};
let e3 = "delete all";
let useFolderList = LocalState_f("useFolderList");
let useExportSelections = LocalState_f("useExportSelections");
let useKeyboardShortcuts = LocalState_f("useKeyboardShortcuts");
let useDefaultModel = LocalState_f("useDefaultModel");
let useDefaultSystemMessage = LocalState_f("useDefaultSystemMessage");
let useStreaming2 = LocalState_f("useStreaming");
let useAutomaticTitle2 = LocalState_f("useAutomaticTitle");
let useSuggestKeywords = LocalState_f("useSuggestKeywords");
let useSearchEngine2 = LocalState_f("useSearchEngine");
let useUserProfiles = LocalState_f("useUserProfiles");
let useCustomModels = LocalState_f("useCustomModels");
let useLatestSeenUpdate = LocalState_f("useLatestSeenUpdate");
let useHiddenButtons = LocalState_f("useHiddenButtons");
let useActionButtonsLabel = LocalState_f("useActionButtonsLabel");
let useCustomSearchEngineID = LocalState_f("useCustomSearchEngineID");
let useCustomSearchAPIKey = LocalState_f("useCustomSearchAPIKey");
let useUserPluginSettings = LocalState_f("useUserPluginSettings");
let usePluginPresets = LocalState_f("usePluginPresets");
let useCharacterSettings = LocalState_f("useCharacterSettings");
let usePromptSettings = LocalState_f("usePromptSettings");
let useUserInstalledModelIDs = LocalState_f("useUserInstalledModelIDs");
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
        localBlobID: UuidUtilities_f2(),
        metadata,
        sync,
        blobPaths: [path2]
      };
      t.set(blobID, n);
    };
  Array.isArray(e.chats) && e.chats.forEach((e, t) => {
    ChatStorage_U(e).forEach(e => {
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
  return (await SyncBlobPresigning_f(a)).forEach(e => {
    l.set(e.blobID, e.url);
  }), Array.from(t.values()).map(e => ({
    ...e,
    sync: {
      ...e.sync,
      url: e.sync?.url && new URL(e.sync.url).origin === window.location.origin ? e.sync.url : l.get(e.sync?.blobID)
    }
  }));
};
import "./SettingsPanelParts/DataSettings.jsx";
let useKeyboardShortcuts2 = LocalState_f("useKeyboardShortcuts");
let tk = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
import "./SettingsPanelParts/SettingsShortcutsKeySelectView.jsx";
let tS = {
  id: "fWsBTs"
};
var UsageLimitUtilitiesSection1 = UsageLimitUtilitiesSection1Import;
let tE = "font-semibold px-3 py-3.5 text-sm text-slate-900 dark:text-white";
import "./SettingsPanelParts/EntityView.jsx";
import "./SettingsPanelParts/EntityRuleView.jsx";
import "./SettingsPanelParts/AdminLimitsProgressListView.jsx";
import "./SettingsPanelParts/UserIDView.jsx";
import { UserDataStoreRefOnStartChangeApparanceSettingsView } from "./SettingsPanelParts/UserDataStoreRefOnStartChangeApparanceSettingsView.jsx";
function SettingsPanel({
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
SettingsPanelApi = {
  default: SettingsPanel
};
export { SettingsPanelApi };
export { useSidebarColorHue, ChatUtilitiesApi, useCompactSidebarLine, useFontSize, useContentWidth, LinguiReact, useExtensionURLs, LinguiCore, LoadingSpinnerApi, useSearchEngine, useSoundMode, useEnterToSend, useReopenPreviousChat, useAutoArchiveOldChats, useAutoDeleteArchivedChats, useQueueDelaySeconds, useAutomaticTitle, useTitleGenerationSettings, useContextSummarySettings, useFinalizeResponseSettings, useSideChatSettings, ChatRuntimeContextApi, useDraftMCPServersJSON, et, useStreaming, useEnhancedRendering, useCustomNumberMessagesToLoad, useEnableFloatingToolbar, useFloatingToolbarPosition, eR, useFolderList, useKeyboardShortcuts, useDefaultModel, useDefaultSystemMessage, useStreaming2, useAutomaticTitle2, useSuggestKeywords, useSearchEngine2, useUserProfiles, useCustomModels, useLatestSeenUpdate, useHiddenButtons, useActionButtonsLabel, useCustomSearchEngineID, useCustomSearchAPIKey, useUserPluginSettings, usePluginPresets, useCharacterSettings, usePromptSettings, useUserInstalledModelIDs, useExportSelections, e7, tj, tv, DateFns, eQ, ChatStorageSection8, ty, PresignedResourceFetchApi, e3, SettingsArchivedChatsViewButtonView, useKeyboardShortcuts2, tk, UsageLimitUtilitiesSection1, tE, tS, ReactHotToast, WidthHeightView, eO };
