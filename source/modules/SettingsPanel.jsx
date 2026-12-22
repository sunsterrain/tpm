import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import "@lingui/core";
import "./Theme.jsx";
import "./state/ApplicationConstants.jsx";
import { createPersistedState } from "./LocalState.jsx";
import "./ChatUtilities.jsx";
import "./state/SidebarThemeHook.jsx";
import "./icons/LoadingSpinner.jsx";
import "./ui/ConfirmationButton.jsx";
import "react";
import "./ui/ConfigurableToggleSwitch.jsx";
import "./chat/ChatRuntimeContext.jsx";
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
import "react-hot-toast";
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
import "date-fns";
import "./plugins/InstalledPluginsHook.jsx";
import "./agents/UserCharactersHook.jsx";
import "./state/SyncResponseParser.jsx";
import "fast-json-stable-stringify";
import { ArchiveIcon } from "./icons/ReactIconsLargeSolidPack.jsx";
import * as Jszip from "jszip";
import "./attachments/PresignedResourceFetch.jsx";
import { getBlobPresignTokens } from "./attachments/SyncBlobPresigning.jsx";
import { collectSyncedBlobs } from "./ChatStorage.jsx";
import "object-sizeof";
import "./providers/DefaultModelParametersHook.jsx";
import { v4 as uuidv4 } from "uuid";
import "./ui/ObjectPathPatcher.jsx";
import "./ui/InlineErrorMessage.jsx";
import "./providers/UsageLimitUtilities.jsx";
import "./ui/SidebarIconButton.jsx";
let SettingsPanelApi;
let useSidebarColorHue = createPersistedState("useSidebarColorHue");
let useCompactSidebarLine = createPersistedState("useCompactSidebarLine");
let useFontSize = createPersistedState("useFontSize");
let useContentWidth = createPersistedState("useContentWidth");
import "./SettingsPanelParts/SettingsAppearanceThemeSelectView.jsx";
let useExtensionURLs = createPersistedState("useExtensionURLs");
import "./SettingsPanelParts/SettingsExtensionsLearnMoreLinkView.jsx";
let useSearchEngine = createPersistedState("useSearchEngine");
let useSoundMode = createPersistedState("useSoundMode");
let useEnterToSend = createPersistedState("useEnterToSend");
let useReopenPreviousChat = createPersistedState("useReopenPreviousChat");
let useAutoArchiveOldChats = createPersistedState("useAutoArchiveOldChats");
let useAutoDeleteArchivedChats = createPersistedState(
  "useAutoDeleteArchivedChats",
);
let useQueueDelaySeconds = createPersistedState("useQueueDelaySeconds");
import "./SettingsPanelParts/SettingsGeneralSoundNotificationsToggleView.jsx";
import "./SettingsPanelParts/SettingsTitleGenerationModelSelectView.jsx";
import "./SettingsPanelParts/SettingsContextSummaryResetButtonView.jsx";
import "./SettingsPanelParts/SettingsFinalizeResponseResetButtonView.jsx";
import "./SettingsPanelParts/SettingsInternalPromptsSideChatModelSelectView.jsx";
let useAutomaticTitle = createPersistedState("useAutomaticTitle");
let useTitleGenerationSettings = createPersistedState(
  "useTitleGenerationSettings",
);
let useContextSummarySettings = createPersistedState(
  "useContextSummarySettings",
);
let useFinalizeResponseSettings = createPersistedState(
  "useFinalizeResponseSettings",
);
let useSideChatSettings = createPersistedState("useSideChatSettings");
import "./SettingsPanelParts/SettingsPanelView.jsx";
let useDraftMCPServersJSON = createPersistedState("useDraftMCPServersJSON");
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
let useStreaming = createPersistedState("useStreaming");
let useEnhancedRendering = createPersistedState("useEnhancedRendering");
let useCustomNumberMessagesToLoad = createPersistedState(
  "useCustomNumberMessagesToLoad",
);
let useEnableFloatingToolbar = createPersistedState("useEnableFloatingToolbar");
let useFloatingToolbarPosition = createPersistedState(
  "useFloatingToolbarPosition",
);
import "./SettingsPanelParts/SettingsDisplayStreamToggleView.jsx";
import "./SettingsPanelParts/SettingsNavigation.jsx";
import "./SettingsPanelParts/StorageStatsReportToggleButtonView.jsx";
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
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <StrokePath d="M14.25 6.7083V4.25C14.25 3.145 13.355 2.25 12.25 2.25H4.75C3.645 2.25 2.75 3.145 2.75 4.25V13.25C2.75 14.355 3.645 15.25 4.75 15.25" />
        <StrokePath d="M8.25 11.75H10.25L13.25 9.5V17L10.25 14.75H8.25C7.698 14.75 7.25 14.302 7.25 13.75V12.75C7.25 12.198 7.698 11.75 8.25 11.75Z" />
        <StrokePath d="M15.75 10.813C16.507 11.358 17 12.246 17 13.25C17 14.254 16.507 15.142 15.75 15.687" />
        <StrokePath d="M5.75 5.25H11.25" />
        <StrokePath d="M5.75 8.25H9" />
      </g>
    </SvgIcon>
  );
}
function SettingsArchivedChatsViewButtonView({ onViewArchivedChats }) {
  return (
    <Stack my="4">
      <Heading level={3} scale="xl" weight="bold">
        <Trans id="-Lpf4M" />
      </Heading>
      <ActionButton
        data-element-id="settings-archived-chats-view-button"
        type="button"
        transition="colors"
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
          <Trans id="f9_4E5" />
        </span>
      </ActionButton>
    </Stack>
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
    this.includeMetadata = value.includeMetadata !== false;
  }
  queueFile(value, text, value2 = {}) {
    typeof text != "string" || value.includes(".") || (value = `${value}.txt`);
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
          typeof item.contentProvider == "function"
            ? await item.contentProvider()
            : item.contentProvider;
        if (text == null) continue;
        let mimeType = item.options.mimeType || "application/octet-stream";
        text instanceof Blob && (mimeType = text.type || mimeType);
        let value = null;
        text instanceof File && (value = text.lastModified);
        this.metadata[item.path] = {
          type: mimeType,
          size: text.size || (typeof text == "string" ? text.length : 0),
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
        if (typeof text == "string") {
          options.binary = false;
          item.options.compressionLevel ||
            (options.compressionOptions.level = 6);
          this.metadata[item.path].type = item.options.mimeType || "text/plain";
        } else if (
          typeof text != "object" ||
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
let message_nDSZq = {
  id: "_nDSZq",
};
let DELETE_ALL_CONFIRM_TEXT = "delete all";
let useFolderList = createPersistedState("useFolderList");
let useExportSelections = createPersistedState("useExportSelections");
let useKeyboardShortcuts = createPersistedState("useKeyboardShortcuts");
let useDefaultModel = createPersistedState("useDefaultModel");
let useDefaultSystemMessage = createPersistedState("useDefaultSystemMessage");
let useStreaming2 = createPersistedState("useStreaming");
let useAutomaticTitle2 = createPersistedState("useAutomaticTitle");
let useSuggestKeywords = createPersistedState("useSuggestKeywords");
let useSearchEngine2 = createPersistedState("useSearchEngine");
let useUserProfiles = createPersistedState("useUserProfiles");
let useCustomModels = createPersistedState("useCustomModels");
let useLatestSeenUpdate = createPersistedState("useLatestSeenUpdate");
let useHiddenButtons = createPersistedState("useHiddenButtons");
let useActionButtonsLabel = createPersistedState("useActionButtonsLabel");
let useCustomSearchEngineID = createPersistedState("useCustomSearchEngineID");
let useCustomSearchAPIKey = createPersistedState("useCustomSearchAPIKey");
let useUserPluginSettings = createPersistedState("useUserPluginSettings");
let usePluginPresets = createPersistedState("usePluginPresets");
let useCharacterSettings = createPersistedState("useCharacterSettings");
let usePromptSettings = createPersistedState("usePromptSettings");
let useUserInstalledModelIDs = createPersistedState("useUserInstalledModelIDs");
let exportSectionOptions = [
  {
    id: "chats",
    label: <Trans id="8Q-lLG" />,
  },
  {
    id: "folders",
    label: <Trans id="HSh8u_" />,
  },
  {
    id: "prompts",
    label: <Trans id="Qmr3jO" />,
  },
  {
    id: "characters",
    label: <Trans id="8Uv5e6" />,
  },
  {
    id: "plugins",
    label: <Trans id="ohUJJM" />,
  },
  {
    id: "profile",
    label: <Trans id="vrQQgz" />,
  },
  {
    id: "preferences",
    label: <Trans id="Q6hhn8" />,
  },
  {
    id: "modelSettings",
    label: <Trans id="VdtyvK" />,
  },
  {
    id: "keyboardShortcuts",
    label: <Trans id="h7MgpO" />,
  },
  {
    id: "customModels",
    label: <Trans id="4OzRwX" />,
  },
  {
    id: "attachments",
    label: <Trans id="w_Sphq" />,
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
let useKeyboardShortcuts2 = createPersistedState("useKeyboardShortcuts");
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
let adminTableHeaderClasses =
  "font-semibold px-3 py-3.5 text-sm text-slate-900 dark:text-white";
import "./SettingsPanelParts/EntityView.jsx";
import "./SettingsPanelParts/EntityRuleView.jsx";
import "./SettingsPanelParts/AdminLimitsProgressListView.jsx";
import "./SettingsPanelParts/UserIDView.jsx";
import { UserDataStoreRefOnStartChangeApparanceSettingsView } from "./SettingsPanelParts/UserDataStoreRefOnStartChangeApparanceSettingsView.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Heading } from "./components/ui/Heading.jsx";
import { ActionButton } from "./components/ui/ActionButton.jsx";
import { StrokePath } from "./components/ui/StrokePath.jsx";
import { SvgIcon } from "./components/ui/SvgIcon.jsx";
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
    <Stack padding="6" className="h-screen" overflow="yAuto">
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
    </Stack>
  );
}
SettingsPanelApi = {
  default: SettingsPanel,
};
export { SettingsPanelApi };
export {
  useSidebarColorHue,
  useCompactSidebarLine,
  useFontSize,
  useContentWidth,
  useExtensionURLs,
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
  useDraftMCPServersJSON,
  mcpServersConfigExample,
  useStreaming,
  useEnhancedRendering,
  useCustomNumberMessagesToLoad,
  useEnableFloatingToolbar,
  useFloatingToolbarPosition,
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
  ZipBatchWriter,
  collectBlobEntries,
  DELETE_ALL_CONFIRM_TEXT,
  SettingsArchivedChatsViewButtonView,
  useKeyboardShortcuts2,
  KEYBOARD_SHORTCUT_LETTERS,
  adminTableHeaderClasses,
  messageFWsBTs,
  DocumentSpeakerIcon,
  SettingsPanelIcon,
};
