import { Trans } from "@lingui/react";
import "@lingui/core";
import "./Theme.jsx";
import "./state/ApplicationConstants.jsx";
import { createPersistedState } from "./LocalState.jsx";
import "./ChatUtilities.jsx";
import "./state/SidebarThemeHook.jsx";
import "./icons/LoadingSpinner.jsx";
import "./ui/ConfirmationButton.jsx";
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
const useSidebarColorHue = createPersistedState("useSidebarColorHue");
const useCompactSidebarLine = createPersistedState("useCompactSidebarLine");
const useFontSize = createPersistedState("useFontSize");
const useContentWidth = createPersistedState("useContentWidth");
import "./SettingsPanelParts/SettingsAppearanceThemeSelect.jsx";
const useExtensionURLs = createPersistedState("useExtensionURLs");
import "./SettingsPanelParts/SettingsExtensionsLearnMoreLink.jsx";
const useSearchEngine = createPersistedState("useSearchEngine");
const useSoundMode = createPersistedState("useSoundMode");
const useEnterToSend = createPersistedState("useEnterToSend");
const useReopenPreviousChat = createPersistedState("useReopenPreviousChat");
const useAutoArchiveOldChats = createPersistedState("useAutoArchiveOldChats");
const useAutoDeleteArchivedChats = createPersistedState(
  "useAutoDeleteArchivedChats",
);
const useQueueDelaySeconds = createPersistedState("useQueueDelaySeconds");
import "./SettingsPanelParts/SettingsGeneralSoundNotificationsToggle.jsx";
import "./SettingsPanelParts/SettingsTitleGenerationModelSelect.jsx";
import "./SettingsPanelParts/SettingsContextSummaryResetButton.jsx";
import "./SettingsPanelParts/SettingsFinalizeResponseResetButton.jsx";
import "./SettingsPanelParts/SettingsInternalPromptsSideChatModelSelect.jsx";
const useAutomaticTitle = createPersistedState("useAutomaticTitle");
const useTitleGenerationSettings = createPersistedState(
  "useTitleGenerationSettings",
);
const useContextSummarySettings = createPersistedState(
  "useContextSummarySettings",
);
const useFinalizeResponseSettings = createPersistedState(
  "useFinalizeResponseSettings",
);
const useSideChatSettings = createPersistedState("useSideChatSettings");
import "./SettingsPanelParts/SettingsPanelView.jsx";
const useDraftMCPServersJSON = createPersistedState("useDraftMCPServersJSON");
const mcpServersConfigExample = `{
  "mcpServers": {
    "my_mcp_server": {
      "command": "npx",
      "args": ["-y", "this is an example server - replace with your own "]
    }
  }
}`;
import "./SettingsPanelParts/McpServersSetupConnectorButton.jsx";
import "./SettingsPanelParts/SettingsMcpSetupButton.jsx";
const useStreaming = createPersistedState("useStreaming");
const useEnhancedRendering = createPersistedState("useEnhancedRendering");
const useCustomNumberMessagesToLoad = createPersistedState(
  "useCustomNumberMessagesToLoad",
);
const useEnableFloatingToolbar = createPersistedState(
  "useEnableFloatingToolbar",
);
const useFloatingToolbarPosition = createPersistedState(
  "useFloatingToolbarPosition",
);
import "./SettingsPanelParts/SettingsDisplayStreamToggle.jsx";
import "./SettingsPanelParts/SettingsNavigation.jsx";
import "./SettingsPanelParts/StorageStatsReportToggleButton.jsx";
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
        <Trans id="-Lpf4M" /* Archived Chats */ />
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
          <Trans id="f9_4E5" /* View Archived Chats */ />
        </span>
      </ActionButton>
    </Stack>
  );
}
class ZipBatchWriter {
  constructor(writerOptions = {}) {
    this.zip = new Jszip.default();
    this.pendingFiles = [];
    this.fileCount = 0;
    this.batchSize = writerOptions.batchSize || 10;
    this.filename = writerOptions.filename || `download_${Date.now()}.zip`;
    this.metadata = {};
    this.includeMetadata = writerOptions.includeMetadata !== false;
  }
  queueFile(path, text, fileOptions = {}) {
    if (!(typeof text != "string" || path.includes("."))) {
      path = `${path}.txt`;
    }
    this.pendingFiles.push({
      path,
      contentProvider: text,
      options: fileOptions,
    });
    return this;
  }
  async _processBatch() {
    const items = this.pendingFiles.splice(0, this.batchSize);
    for (const item of items) {
      try {
        let text =
          typeof item.contentProvider == "function"
            ? await item.contentProvider()
            : item.contentProvider;
        if (text == null) continue;
        let mimeType = item.options.mimeType || "application/octet-stream";
        if (text instanceof Blob) {
          mimeType = text.type || mimeType;
        }
        let lastModified = null;
        if (text instanceof File) {
          lastModified = text.lastModified;
        }
        this.metadata[item.path] = {
          type: mimeType,
          size: text.size || (typeof text == "string" ? text.length : 0),
          lastModified: lastModified || Date.now(),
        };
        const parts = item.path.split("/");
        const last = parts.pop();
        let zip = this.zip;
        for (const part of parts) {
          if (part) {
            zip = zip.folder(part);
          }
        }
        const options = {
          compression: item.options.compression || "DEFLATE",
          compressionOptions: {
            level: item.options.compressionLevel || 1,
          },
        };
        if (typeof text == "string") {
          options.binary = false;
          if (!item.options.compressionLevel) {
            options.compressionOptions.level = 6;
          }
          this.metadata[item.path].type = item.options.mimeType || "text/plain";
        } else if (
          typeof text != "object" ||
          text instanceof Blob ||
          text instanceof ArrayBuffer
        ) {
          if (text instanceof Blob) {
            options.binary = true;
            if (this._isCompressedType(mimeType)) {
              options.compression = "STORE";
            }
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
          if (!item.options.compressionLevel) {
            options.compressionOptions.level = 6;
          }
          this.metadata[item.path].type = "application/json";
        }
        zip.file(last, text, options);
        this.fileCount++;
      } catch (error) {
        console.error(`Error processing file ${item.path}:`, error);
      }
    }
    return items.length;
  }
  async generateZipStreaming(onProgress) {
    const length = this.pendingFiles.length;
    let number = 0;
    for (; this.pendingFiles.length > 0; ) {
      number += await this._processBatch();
      if (onProgress) {
        onProgress({
          phase: "processing",
          processed: number,
          total: length,
          percentage: Math.round((number / length) * 100),
        });
      }
    }
    if (this.includeMetadata && Object.keys(this.metadata).length > 0) {
      this.zip.file("metadata.json", JSON.stringify(this.metadata, null, 2), {
        compression: "DEFLATE",
        compressionOptions: {
          level: 6,
        },
      });
    }
    if (onProgress) {
      onProgress({
        phase: "generating",
        percentage: 0,
      });
    }
    return await this.zip.generateAsync(
      {
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: {
          level: 1,
        },
        streamFiles: true,
      },
      (progressInfo) => {
        if (onProgress) {
          onProgress({
            phase: "generating",
            percentage: Math.round(progressInfo.percent),
          });
        }
      },
    );
  }
  async download({ filename, onProgress }) {
    const blob = await this.generateZipStreaming(onProgress);
    const objectUrl = URL.createObjectURL(blob);
    const element = document.createElement("a");
    element.href = objectUrl;
    element.download = filename || this.filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1e3);
  }
  _isCompressedType(mimeType) {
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
    ].includes(mimeType);
  }
  getMetadata() {
    return {
      ...this.metadata,
    };
  }
}
const message_nDSZq = {
  id: "_nDSZq" /* Something went wrong. Please try again. Open Developer Console to see more details. */,
};
const DELETE_ALL_CONFIRM_TEXT = "delete all";
const useFolderList = createPersistedState("useFolderList");
const useExportSelections = createPersistedState("useExportSelections");
const useKeyboardShortcuts = createPersistedState("useKeyboardShortcuts");
const useDefaultModel = createPersistedState("useDefaultModel");
const useDefaultSystemMessage = createPersistedState("useDefaultSystemMessage");
const useStreaming2 = createPersistedState("useStreaming");
const useAutomaticTitle2 = createPersistedState("useAutomaticTitle");
const useSuggestKeywords = createPersistedState("useSuggestKeywords");
const useSearchEngine2 = createPersistedState("useSearchEngine");
const useUserProfiles = createPersistedState("useUserProfiles");
const useCustomModels = createPersistedState("useCustomModels");
const useLatestSeenUpdate = createPersistedState("useLatestSeenUpdate");
const useHiddenButtons = createPersistedState("useHiddenButtons");
const useActionButtonsLabel = createPersistedState("useActionButtonsLabel");
const useCustomSearchEngineID = createPersistedState("useCustomSearchEngineID");
const useCustomSearchAPIKey = createPersistedState("useCustomSearchAPIKey");
const useUserPluginSettings = createPersistedState("useUserPluginSettings");
const usePluginPresets = createPersistedState("usePluginPresets");
const useCharacterSettings = createPersistedState("useCharacterSettings");
const usePromptSettings = createPersistedState("usePromptSettings");
const useUserInstalledModelIDs = createPersistedState(
  "useUserInstalledModelIDs",
);
const exportSectionOptions = [
  {
    id: "chats",
    label: <Trans id="8Q-lLG" /* Chats */ />,
  },
  {
    id: "folders",
    label: <Trans id="HSh8u_" /* Folders */ />,
  },
  {
    id: "prompts",
    label: <Trans id="Qmr3jO" /* Prompts */ />,
  },
  {
    id: "characters",
    label: <Trans id="8Uv5e6" /* Agents */ />,
  },
  {
    id: "plugins",
    label: <Trans id="ohUJJM" /* Plugins */ />,
  },
  {
    id: "profile",
    label: <Trans id="vrQQgz" /* Profiles */ />,
  },
  {
    id: "preferences",
    label: <Trans id="Q6hhn8" /* Preferences */ />,
  },
  {
    id: "modelSettings",
    label: <Trans id="VdtyvK" /* Model Settings */ />,
  },
  {
    id: "keyboardShortcuts",
    label: <Trans id="h7MgpO" /* Keyboard Shortcuts */ />,
  },
  {
    id: "customModels",
    label: <Trans id="4OzRwX" /* Custom Models */ />,
  },
  {
    id: "attachments",
    label: <Trans id="w_Sphq" /* Attachments */ />,
  },
];
const exportSectionDataGroups = [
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
const collectBlobEntries = async (allData) => {
  const map = new Map();
  const addBlobEntry = ({ blobID, metadata, sync, path }) => {
    const existingEntry = map.get(blobID);
    if (existingEntry) {
      existingEntry.metadata = existingEntry.metadata || metadata;
      existingEntry.sync = existingEntry.sync?.url ? existingEntry.sync : sync;
      existingEntry.blobPaths.push(path);
      return;
    }
    const options = {
      localBlobID: uuidv4(),
      metadata,
      sync,
      blobPaths: [path],
    };
    map.set(blobID, options);
  };
  if (Array.isArray(allData.chats)) {
    allData.chats.forEach((chat, index) => {
      collectSyncedBlobs(chat).forEach((syncedBlob) => {
        const blobID = syncedBlob.blobID;
        addBlobEntry({
          blobID,
          metadata: syncedBlob.metadata,
          sync: {
            blobID,
            url: syncedBlob.url,
            at: syncedBlob.syncedAt,
          },
          path: ["chats", index, ...syncedBlob.path],
        });
      });
    });
  }
  if (Array.isArray(allData.userCharacters)) {
    allData.userCharacters.forEach((userCharacter, index) => {
      (userCharacter.trainingFiles || []).forEach((trainingFile, fileIndex) => {
        if (trainingFile?.sync?.blobID) {
          addBlobEntry({
            blobID: trainingFile.sync.blobID,
            metadata: trainingFile.metadata,
            sync: trainingFile.sync,
            path: ["userCharacters", index, "trainingFiles", fileIndex],
          });
        }
      });
    });
  }
  if (Array.isArray(allData.folders)) {
    allData.folders.forEach((folder, index) => {
      (folder.settings?.files || []).forEach((file, fileIndex) => {
        if (file?.sync?.blobID) {
          addBlobEntry({
            blobID: file.sync.blobID,
            metadata: file.metadata,
            sync: file.sync,
            path: ["folders", index, "settings", "files", fileIndex],
          });
        }
      });
    });
  }
  const filtered = Array.from(map.values())
    .map((item) => item.sync)
    .filter(
      (sync) =>
        sync?.url && new URL(sync.url).origin !== window.location.origin,
    );
  const presignTokensByBlobID = new Map();
  (await getBlobPresignTokens(filtered)).forEach((blobPresignToken) => {
    presignTokensByBlobID.set(blobPresignToken.blobID, blobPresignToken.url);
  });
  return Array.from(map.values()).map((item) => ({
    ...item,
    sync: {
      ...item.sync,
      url:
        item.sync?.url &&
        new URL(item.sync.url).origin === window.location.origin
          ? item.sync.url
          : presignTokensByBlobID.get(item.sync?.blobID),
    },
  }));
};
import "./SettingsPanelParts/DataSettings.jsx";
const useKeyboardShortcuts2 = createPersistedState("useKeyboardShortcuts");
const KEYBOARD_SHORTCUT_LETTERS = [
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
import "./SettingsPanelParts/SettingsShortcutsKeySelect.jsx";
const messageFWsBTs = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
const adminTableHeaderClasses =
  "font-semibold px-3 py-3.5 text-sm text-slate-900 dark:text-white";
import "./SettingsPanelParts/UsageLimitEntityRow.jsx";
import "./SettingsPanelParts/UsageLimitRuleRow.jsx";
import "./SettingsPanelParts/AdminLimitsProgressList.jsx";
import "./SettingsPanelParts/UsageLimitProgress.jsx";
import { SettingsPanelContent } from "./SettingsPanelParts/SettingsPanelContent.jsx";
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
      <SettingsPanelContent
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
const SettingsPanelApi = {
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
