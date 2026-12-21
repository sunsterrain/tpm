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
import "./Theme.jsx";
import "./state/ApplicationConstants.jsx";
import { LocalState } from "./LocalState.jsx";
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
  U: ReactHotToastPackage["toast"],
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
  f: DateFnsPackage["format"],
};
import "./plugins/InstalledPluginsHook.jsx";
import "./agents/UserCharactersHook.jsx";
import "./state/SyncResponseParser.jsx";
import "fast-json-stable-stringify";
import { ArchiveIcon } from "./icons/ReactIconsLargeSolidPack.jsx";
import * as Jszip from "jszip";
import { PresignedResourceFetchApi as PresignedResourceFetchApiImport } from "./attachments/PresignedResourceFetch.jsx";
import { getBlobPresignTokens } from "./attachments/SyncBlobPresigning.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "./ChatStorage.jsx";
import { collectSyncedBlobs } from "./ChatStorage.jsx";
import "object-sizeof";
import "./providers/DefaultModelParametersHook.jsx";
import { uuidv4 } from "./state/UuidUtilities.jsx";
import "./ui/ObjectPathPatcher.jsx";
import "./ui/InlineErrorMessage.jsx";
import { UsageLimitUtilitiesSection1 as UsageLimitUtilitiesSection1Import } from "./providers/UsageLimitUtilities.jsx";
import "./ui/SidebarIconButton.jsx";
let SettingsPanelApi;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let useSidebarColorHue = LocalState("useSidebarColorHue");
let useCompactSidebarLine = LocalState("useCompactSidebarLine");
let useFontSize = LocalState("useFontSize");
let useContentWidth = LocalState("useContentWidth");
import "./SettingsPanelParts/SettingsAppearanceThemeSelectView.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
let useExtensionURLs = LocalState("useExtensionURLs");
import "./SettingsPanelParts/SettingsExtensionsLearnMoreLinkView.jsx";
let useSearchEngine = LocalState("useSearchEngine");
let useSoundMode = LocalState("useSoundMode");
let useEnterToSend = LocalState("useEnterToSend");
let useReopenPreviousChat = LocalState("useReopenPreviousChat");
let useAutoArchiveOldChats = LocalState("useAutoArchiveOldChats");
let useAutoDeleteArchivedChats = LocalState("useAutoDeleteArchivedChats");
let useQueueDelaySeconds = LocalState("useQueueDelaySeconds");
import "./SettingsPanelParts/SettingsGeneralSoundNotificationsToggleView.jsx";
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
import "./SettingsPanelParts/SettingsTitleGenerationModelSelectView.jsx";
import "./SettingsPanelParts/SettingsContextSummaryResetButtonView.jsx";
import "./SettingsPanelParts/SettingsFinalizeResponseResetButtonView.jsx";
import "./SettingsPanelParts/SettingsInternalPromptsSideChatModelSelectView.jsx";
let useAutomaticTitle = LocalState("useAutomaticTitle");
let useTitleGenerationSettings = LocalState("useTitleGenerationSettings");
let useContextSummarySettings = LocalState("useContextSummarySettings");
let useFinalizeResponseSettings = LocalState("useFinalizeResponseSettings");
let useSideChatSettings = LocalState("useSideChatSettings");
import "./SettingsPanelParts/SettingsPanelView.jsx";
let useDraftMCPServersJSON = LocalState("useDraftMCPServersJSON");
let mcpServersConfigExample = `{
  "mcpServers": {
    "my_mcp_server": {
      "command": "npx",
      "args": ["-y", "this is an example server - replace with your own "]
    }
  }
}`;
import "./SettingsPanelParts/McpServersSetupConnectorButtonView.jsx";
import "./SettingsPanelParts/SettingsMcpSetupButtonView.jsx";
let useStreaming = LocalState("useStreaming");
let useEnhancedRendering = LocalState("useEnhancedRendering");
let useCustomNumberMessagesToLoad = LocalState("useCustomNumberMessagesToLoad");
let useEnableFloatingToolbar = LocalState("useEnableFloatingToolbar");
let useFloatingToolbarPosition = LocalState("useFloatingToolbarPosition");
import "./SettingsPanelParts/SettingsDisplayStreamToggleView.jsx";
import "./SettingsPanelParts/SettingsNavigation.jsx";
import "./SettingsPanelParts/StorageStatsReportToggleButtonView.jsx";
var ReactHotToast = ReactHotToastImport;
function SettingsPanelIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "currentColor",
    },
    child: [
      {
        tag: "path",
        attr: {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M13.5 1.5L15 0h7.5L24 1.5V9l-1.5 1.5H15L13.5 9V1.5zm1.5 0V9h7.5V1.5H15zM0 15V6l1.5-1.5H9L10.5 6v7.5H18l1.5 1.5v7.5L18 24H1.5L0 22.5V15zm9-1.5V6H1.5v7.5H9zM9 15H1.5v7.5H9V15zm1.5 7.5H18V15h-7.5v7.5z",
        },
        child: [],
      },
    ],
  })(props);
}
function DocumentSpeakerIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M14.25 6.7083V4.25C14.25 3.145 13.355 2.25 12.25 2.25H4.75C3.645 2.25 2.75 3.145 2.75 4.25V13.25C2.75 14.355 3.645 15.25 4.75 15.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M8.25 11.75H10.25L13.25 9.5V17L10.25 14.75H8.25C7.698 14.75 7.25 14.302 7.25 13.75V12.75C7.25 12.198 7.698 11.75 8.25 11.75Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M15.75 10.813C16.507 11.358 17 12.246 17 13.25C17 14.254 16.507 15.142 15.75 15.687"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M5.75 5.25H11.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M5.75 8.25H9"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
var LinguiCoreAlias = LinguiCore;
var DateFns = DateFnsImport;
function SettingsArchivedChatsViewButtonView({ onViewArchivedChats }) {
  return (
    <div className="my-4">
      <Text as="h3" scale="xl" weight="bold">
        <LinguiReact.O id="-Lpf4M" />
      </Text>
      <Button
        data-element-id="settings-archived-chats-view-button"
        type="button"
        variant="primary"
        rounded="md"
        weight="medium"
        layout="inlineRow"
        focusRing
        transition="colors"
        scale="sm"
        padding="mini"
        disabledCursor
        className="mt-3"
        onClick={onViewArchivedChats}
      >
        <ArchiveIcon
          className="me-2 h-4 w-4 text-white group-hover:text-white"
          aria-hidden="true"
        />
        <span>
          <LinguiReact.O id="f9_4E5" />
        </span>
      </Button>
    </div>
  );
}
class ZipBatchWriter {
  constructor(value = {}) {
    this.zip = new Jszip.default();
    this.pendingFiles = [];
    this.fileCount = 0;
    this.batchSize = value.batchSize || 10;
    this.filename = value.filename || `download_${Date.now()}.zip`;
    this.metadata = {};
    this.includeMetadata = false !== value.includeMetadata;
  }
  queueFile(value, text, value2 = {}) {
    "string" != typeof text || value.includes(".") || (value = `${value}.txt`);
    this.pendingFiles.push({
      path: value,
      contentProvider: text,
      options: value2,
    });
    return this;
  }
  async _processBatch() {
    let items = this.pendingFiles.splice(0, this.batchSize);
    for (let item of items)
      try {
        let text =
          "function" == typeof item.contentProvider
            ? await item.contentProvider()
            : item.contentProvider;
        if (null == text) continue;
        let mimeType = item.options.mimeType || "application/octet-stream";
        text instanceof Blob && (mimeType = text.type || mimeType);
        let value = null;
        text instanceof File && (value = text.lastModified);
        this.metadata[item.path] = {
          type: mimeType,
          size: text.size || ("string" == typeof text ? text.length : 0),
          lastModified: value || Date.now(),
        };
        let parts = item.path.split("/"),
          last = parts.pop(),
          zip = this.zip;
        for (let part of parts) part && (zip = zip.folder(part));
        let options = {
          compression: item.options.compression || "DEFLATE",
          compressionOptions: {
            level: item.options.compressionLevel || 1,
          },
        };
        if ("string" == typeof text) {
          options.binary = false;
          item.options.compressionLevel ||
            (options.compressionOptions.level = 6);
          this.metadata[item.path].type = item.options.mimeType || "text/plain";
        } else if (
          "object" != typeof text ||
          text instanceof Blob ||
          text instanceof ArrayBuffer
        ) {
          if (text instanceof Blob) {
            options.binary = true;
            this._isCompressedType(mimeType) && (options.compression = "STORE");
          } else if (text instanceof ArrayBuffer || text instanceof Uint8Array)
            options.binary = true;
          else {
            text = String(text);
            options.binary = false;
            this.metadata[item.path].type = "text/plain";
          }
        } else {
          text = JSON.stringify(text, null, 2);
          options.binary = false;
          item.options.compressionLevel ||
            (options.compressionOptions.level = 6);
          this.metadata[item.path].type = "application/json";
        }
        zip.file(last, text, options);
        this.fileCount++;
      } catch (error) {
        console.error(`Error processing file ${item.path}:`, error);
      }
    return items.length;
  }
  async generateZipStreaming(callback) {
    let length = this.pendingFiles.length,
      number = 0;
    for (; this.pendingFiles.length > 0; ) {
      number += await this._processBatch();
      callback &&
        callback({
          phase: "processing",
          processed: number,
          total: length,
          percentage: Math.round((number / length) * 100),
        });
    }
    this.includeMetadata &&
      Object.keys(this.metadata).length > 0 &&
      this.zip.file("metadata.json", JSON.stringify(this.metadata, null, 2), {
        compression: "DEFLATE",
        compressionOptions: {
          level: 6,
        },
      });
    callback &&
      callback({
        phase: "generating",
        percentage: 0,
      });
    return await this.zip.generateAsync(
      {
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: {
          level: 1,
        },
        streamFiles: true,
      },
      (value) => {
        callback &&
          callback({
            phase: "generating",
            percentage: Math.round(value.percent),
          });
      },
    );
  }
  async download({ filename, onProgress }) {
    let blob = await this.generateZipStreaming(onProgress),
      objectUrl = URL.createObjectURL(blob),
      element = document.createElement("a");
    element.href = objectUrl;
    element.download = filename || this.filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1e3);
  }
  _isCompressedType(value) {
    return [
      "image/jpeg",
      "image/png",
      "image/webp",
      "video/mp4",
      "video/webm",
      "audio/mp3",
      "audio/mpeg",
      "application/zip",
      "application/pdf",
    ].includes(value);
  }
  getMetadata() {
    return {
      ...this.metadata,
    };
  }
}
var PresignedResourceFetchApi = PresignedResourceFetchApiImport;
var ChatStorageSection8 = ChatStorageSection8Import;
let message_nDSZq = {
  id: "_nDSZq",
};
let DELETE_ALL_CONFIRM_TEXT = "delete all";
let useFolderList = LocalState("useFolderList");
let useExportSelections = LocalState("useExportSelections");
let useKeyboardShortcuts = LocalState("useKeyboardShortcuts");
let useDefaultModel = LocalState("useDefaultModel");
let useDefaultSystemMessage = LocalState("useDefaultSystemMessage");
let useStreaming2 = LocalState("useStreaming");
let useAutomaticTitle2 = LocalState("useAutomaticTitle");
let useSuggestKeywords = LocalState("useSuggestKeywords");
let useSearchEngine2 = LocalState("useSearchEngine");
let useUserProfiles = LocalState("useUserProfiles");
let useCustomModels = LocalState("useCustomModels");
let useLatestSeenUpdate = LocalState("useLatestSeenUpdate");
let useHiddenButtons = LocalState("useHiddenButtons");
let useActionButtonsLabel = LocalState("useActionButtonsLabel");
let useCustomSearchEngineID = LocalState("useCustomSearchEngineID");
let useCustomSearchAPIKey = LocalState("useCustomSearchAPIKey");
let useUserPluginSettings = LocalState("useUserPluginSettings");
let usePluginPresets = LocalState("usePluginPresets");
let useCharacterSettings = LocalState("useCharacterSettings");
let usePromptSettings = LocalState("usePromptSettings");
let useUserInstalledModelIDs = LocalState("useUserInstalledModelIDs");
let exportSectionOptions = [
  {
    id: "chats",
    label: <LinguiReact.O id="8Q-lLG" />,
  },
  {
    id: "folders",
    label: <LinguiReact.O id="HSh8u_" />,
  },
  {
    id: "prompts",
    label: <LinguiReact.O id="Qmr3jO" />,
  },
  {
    id: "characters",
    label: <LinguiReact.O id="8Uv5e6" />,
  },
  {
    id: "plugins",
    label: <LinguiReact.O id="ohUJJM" />,
  },
  {
    id: "profile",
    label: <LinguiReact.O id="vrQQgz" />,
  },
  {
    id: "preferences",
    label: <LinguiReact.O id="Q6hhn8" />,
  },
  {
    id: "modelSettings",
    label: <LinguiReact.O id="VdtyvK" />,
  },
  {
    id: "keyboardShortcuts",
    label: <LinguiReact.O id="h7MgpO" />,
  },
  {
    id: "customModels",
    label: <LinguiReact.O id="4OzRwX" />,
  },
  {
    id: "attachments",
    label: <LinguiReact.O id="w_Sphq" />,
  },
];
let exportSectionDataGroups = [
  {
    section: "chats",
    data: ["chats"],
  },
  {
    section: "attachments",
    data: [],
  },
  {
    section: "folders",
    data: ["folders"],
  },
  {
    section: "prompts",
    data: ["userPrompts", "promptSettings"],
  },
  {
    section: "characters",
    data: ["userCharacters", "characterSettings"],
  },
  {
    section: "plugins",
    data: [
      "installedPlugins",
      "customSearchEngineID",
      "customSearchAPIKey",
      "userPluginSettings",
      "pluginPresets",
    ],
  },
  {
    section: "profile",
    data: ["userProfiles"],
  },
  {
    section: "preferences",
    data: [
      "hiddenButtons",
      "actionButtonsLabel",
      "streaming",
      "automaticTitle",
      "suggestKeywords",
      "searchEngine",
    ],
  },
  {
    section: "modelSettings",
    data: [
      "defaultModel",
      "defaultSystemMessage",
      "defaultModelParameters",
      "modelIDsOrder",
      "hiddenModelIDs",
    ],
  },
  {
    section: "keyboardShortcuts",
    data: ["keyboardShortcuts"],
  },
  {
    section: "customModels",
    data: ["customModels"],
  },
];
let collectBlobEntries = async (value) => {
  let map = new Map(),
    callback = ({ blobID, metadata, sync, path: path2 }) => {
      let value2 = map.get(blobID);
      if (value2) {
        value2.metadata = value2.metadata || metadata;
        value2.sync = value2.sync?.url ? value2.sync : sync;
        value2.blobPaths.push(path2);
        return;
      }
      let options = {
        localBlobID: uuidv4(),
        metadata,
        sync,
        blobPaths: [path2],
      };
      map.set(blobID, options);
    };
  Array.isArray(value.chats) &&
    value.chats.forEach((chat, index) => {
      collectSyncedBlobs(chat).forEach((item) => {
        let blobID = item.blobID;
        callback({
          blobID,
          metadata: item.metadata,
          sync: {
            blobID,
            url: item.url,
            at: item.syncedAt,
          },
          path: ["chats", index, ...item.path],
        });
      });
    });
  Array.isArray(value.userCharacters) &&
    value.userCharacters.forEach((userCharacter, index) => {
      (userCharacter.trainingFiles || []).forEach((item, index2) => {
        item?.sync?.blobID &&
          callback({
            blobID: item.sync.blobID,
            metadata: item.metadata,
            sync: item.sync,
            path: ["userCharacters", index, "trainingFiles", index2],
          });
      });
    });
  Array.isArray(value.folders) &&
    value.folders.forEach((folder, index) => {
      (folder.settings?.files || []).forEach((item, index2) => {
        item?.sync?.blobID &&
          callback({
            blobID: item.sync.blobID,
            metadata: item.metadata,
            sync: item.sync,
            path: ["folders", index, "settings", "files", index2],
          });
      });
    });
  let filtered = Array.from(map.values())
      .map((item) => item.sync)
      .filter(
        (item) =>
          item?.url && new URL(item.url).origin !== window.location.origin,
      ),
    map2 = new Map();
  (await getBlobPresignTokens(filtered)).forEach((item) => {
    map2.set(item.blobID, item.url);
  });
  return Array.from(map.values()).map((item) => ({
    ...item,
    sync: {
      ...item.sync,
      url:
        item.sync?.url &&
        new URL(item.sync.url).origin === window.location.origin
          ? item.sync.url
          : map2.get(item.sync?.blobID),
    },
  }));
};
import "./SettingsPanelParts/DataSettings.jsx";
let useKeyboardShortcuts2 = LocalState("useKeyboardShortcuts");
let KEYBOARD_SHORTCUT_LETTERS = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];
import "./SettingsPanelParts/SettingsShortcutsKeySelectView.jsx";
let messageFWsBTs = {
  id: "fWsBTs",
};
var UsageLimitUtilitiesSection1 = UsageLimitUtilitiesSection1Import;
let adminTableHeaderClasses =
  "font-semibold px-3 py-3.5 text-sm text-slate-900 dark:text-white";
import "./SettingsPanelParts/EntityView.jsx";
import "./SettingsPanelParts/EntityRuleView.jsx";
import "./SettingsPanelParts/AdminLimitsProgressListView.jsx";
import "./SettingsPanelParts/UserIDView.jsx";
import { UserDataStoreRefOnStartChangeApparanceSettingsView } from "./SettingsPanelParts/UserDataStoreRefOnStartChangeApparanceSettingsView.jsx";
import { Text } from "./components/ui/Text.jsx";
import { Button } from "./components/ui/Button.jsx";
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
  onNavigateToKB,
}) {
  return (
    <div className="p-6 h-screen overflow-y-auto">
      <UserDataStoreRefOnStartChangeApparanceSettingsView
        userDataStoreRef={userDataStoreRef}
        hostConfig={hostConfig}
        onStartChangeApparanceSettings={onStartChangeApparanceSettings}
        chats={chats}
        onImportData={onImportData}
        setOpenSidebarColorPopup={setOpenSidebarColorPopup}
        onOpenManageSharedLinks={onOpenManageSharedLinks}
        showManageSharedLinks={showManageSharedLinks}
        licensePayload={licensePayload}
        allowCloudSubscription={allowCloudSubscription}
        licenseError={licenseError}
        verifyLicenseKey={verifyLicenseKey}
        onBuyOrUpgrade={onBuyOrUpgrade}
        onViewArchivedChats={onViewArchivedChats}
        onPluginShortcutClick={onPluginShortcutClick}
        onNavigateToKB={onNavigateToKB}
      />
    </div>
  );
}
SettingsPanelApi = {
  default: SettingsPanel,
};
export { SettingsPanelApi };
export {
  useSidebarColorHue,
  ChatUtilitiesApi,
  useCompactSidebarLine,
  useFontSize,
  useContentWidth,
  LinguiReact,
  useExtensionURLs,
  LinguiCore,
  LoadingSpinnerApi,
  useSearchEngine,
  useSoundMode,
  useEnterToSend,
  useReopenPreviousChat,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
  useQueueDelaySeconds,
  useAutomaticTitle,
  useTitleGenerationSettings,
  useContextSummarySettings,
  useFinalizeResponseSettings,
  useSideChatSettings,
  ChatRuntimeContextApi,
  useDraftMCPServersJSON,
  mcpServersConfigExample,
  useStreaming,
  useEnhancedRendering,
  useCustomNumberMessagesToLoad,
  useEnableFloatingToolbar,
  useFloatingToolbarPosition,
  LinguiCoreAlias,
  useFolderList,
  useKeyboardShortcuts,
  useDefaultModel,
  useDefaultSystemMessage,
  useStreaming2,
  useAutomaticTitle2,
  useSuggestKeywords,
  useSearchEngine2,
  useUserProfiles,
  useCustomModels,
  useLatestSeenUpdate,
  useHiddenButtons,
  useActionButtonsLabel,
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  useUserPluginSettings,
  usePluginPresets,
  useCharacterSettings,
  usePromptSettings,
  useUserInstalledModelIDs,
  useExportSelections,
  message_nDSZq,
  exportSectionOptions,
  exportSectionDataGroups,
  DateFns,
  ZipBatchWriter,
  ChatStorageSection8,
  collectBlobEntries,
  PresignedResourceFetchApi,
  DELETE_ALL_CONFIRM_TEXT,
  SettingsArchivedChatsViewButtonView,
  useKeyboardShortcuts2,
  KEYBOARD_SHORTCUT_LETTERS,
  UsageLimitUtilitiesSection1,
  adminTableHeaderClasses,
  messageFWsBTs,
  ReactHotToast,
  DocumentSpeakerIcon,
  SettingsPanelIcon,
};
