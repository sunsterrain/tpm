import { SettingsPanelContent } from "./SettingsPanelContent.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export const ownSomethingWentWrongMessage = {
  id: "_nDSZq" /* Something went wrong. Please try again. Open Developer Console to see more details. */,
};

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

export const SettingsPanelApi = {
  default: SettingsPanel,
};

export {
  mcpServersConfigExample,
  ZipBatchWriter,
  DELETE_ALL_CONFIRM_TEXT,
  exportSectionDataGroups,
  collectBlobEntries,
  KEYBOARD_SHORTCUT_LETTERS,
  adminTableHeaderClasses,
} from "./settingsPanelHelpers.js";
export {
  SettingsPanelIcon,
  DocumentSpeakerIcon,
  SettingsArchivedChatsViewButtonView,
  exportSectionOptions,
} from "./SettingsPanelElements.jsx";
export {
  useCustomModels,
  useDefaultModel,
  useUserInstalledModelIDs,
  useStreaming,
  useStreaming as useStreaming2,
} from "../models/modelPreferences.js";
export { useCharacterSettings } from "../agents/agentPreferences.js";
export {
  useFloatingToolbarPosition,
  useEnableFloatingToolbar,
} from "../canvas/canvasPreferences.js";
export { useUserProfiles } from "../account/accountPreferences.js";
export {
  useContentWidth,
  useFontSize,
  useSidebarColorHue,
  useCompactSidebarLine,
  useHiddenButtons,
  useActionButtonsLabel,
} from "./appearancePreferences.js";
export {
  useKeyboardShortcuts,
  useKeyboardShortcuts as useKeyboardShortcuts2,
  useExtensionURLs,
  useLatestSeenUpdate,
} from "./appPreferences.js";
export { useExportSelections } from "../backup/syncPreferences.js";
export {
  useFinalizeResponseSettings,
  useCustomNumberMessagesToLoad,
  useDefaultSystemMessage,
  useEnterToSend,
  useSoundMode,
  useAutomaticTitle,
  useAutomaticTitle as useAutomaticTitle2,
  useTitleGenerationSettings,
  useSideChatSettings,
  useContextSummarySettings,
  useEnhancedRendering,
  useQueueDelaySeconds,
  useSuggestKeywords,
} from "../chat/chatPreferences.js";
export {
  useFolderList,
  useReopenPreviousChat,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
} from "../chat/history/chatListPreferences.js";
export { usePromptSettings } from "../prompts/promptPreferences.js";
export {
  usePluginPresets,
  useSearchEngine,
  useSearchEngine as useSearchEngine2,
  useUserPluginSettings,
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  useDraftMCPServersJSON,
} from "../plugins/pluginPreferences.js";
export { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
