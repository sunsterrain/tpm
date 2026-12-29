import { migrateUserProfileAPIKeys } from "../storage/legacyStorage.ts";
import type { SyncedSettings, UserSettings } from "../../shared/types";

const localSetting = (section: string, localStorageKey: string, updater: any) => ({
  updater,
  section,
  localStorageKey,
});

/** For settings that are objects: a synced change is added to what is already there. */
const mergeInto = (setSettings: (value: any) => void) => (updates: any) =>
  setSettings((previousSettings: Partial<UserSettings>) => ({ ...previousSettings, ...updates }));

/**
 * What the sync needs to know about each setting: how to change it, which section of the synced data
 * it belongs to and where it is stored on this device.
 */
export function describeSyncedSettings({
  setQueueDelaySeconds,
  setUserMcpConnections,
  setActionButtonsLabel,
  setAutoArchiveOldChats,
  setAutoDeleteArchivedChats,
  setAutomaticTitle,
  setCharacterSettings,
  setCompactSidebarLine,
  setContentWidth,
  setContextSummarySettings,
  setCustomModels,
  setCustomNumberMessagesToLoad,
  setCustomSearchAPIKey,
  setCustomSearchEngineID,
  setDefaultModel,
  setDefaultModelParameters,
  setDefaultSystemMessage,
  setDismissedNewModelIDs,
  setDismissedOnboarding,
  setEnhancedRendering,
  setExtensionURLs,
  setFinalizeResponseSettings,
  setFontSize,
  setHiddenButtons,
  setKeyboardShortcuts,
  setLatestSeenUpdate,
  setLicenseKey,
  setMemorySettings,
  setModelPresets,
  setModelsSettings,
  setPinnedCharacterLayout,
  setPinnedCharacterOrder,
  setPluginPresets,
  setPromptSettings,
  setProviderSettings,
  setReopenPreviousChat,
  setSearchEngine,
  setSentFirstMessage,
  setSideChatSettings,
  setSidebarColorHue,
  setSidebarWidth,
  setSoundMode,
  setStreaming,
  setSuggestKeywords,
  setTitleGenerationSettings,
  setUserInstalledModelIDs,
  setUserPluginSettings,
  setUserProfiles,
}: {
  setQueueDelaySeconds: (value: string) => void;
  setUserMcpConnections: (value: any) => void;
  setActionButtonsLabel: (value: boolean) => void;
  setAutoArchiveOldChats: (value: string) => void;
  setAutoDeleteArchivedChats: (value: string) => void;
  setAutomaticTitle: (value: boolean) => void;
  setCharacterSettings: (value: any) => void;
  setCompactSidebarLine: (value: boolean) => void;
  setContentWidth: (value: string) => void;
  setContextSummarySettings: (value: any) => void;
  setCustomModels: (value: any) => void;
  setCustomNumberMessagesToLoad: (value: string) => void;
  setCustomSearchAPIKey: (value: string) => void;
  setCustomSearchEngineID: (value: string) => void;
  setDefaultModel: (value: string) => void;
  setDefaultModelParameters: (value: any) => void;
  setDefaultSystemMessage: (value: string) => void;
  setDismissedNewModelIDs: (value: any) => void;
  setDismissedOnboarding: (value: boolean) => void;
  setEnhancedRendering: (value: boolean) => void;
  setExtensionURLs: (value: any) => void;
  setFinalizeResponseSettings: (value: any) => void;
  setFontSize: (value: string) => void;
  setHiddenButtons: (value: any) => void;
  setKeyboardShortcuts: (value: any) => void;
  setLatestSeenUpdate: (value: string) => void;
  setLicenseKey: (value: string) => void;
  setMemorySettings: (value: any) => void;
  setModelPresets: (value: any) => void;
  setModelsSettings: (value: any) => void;
  setPinnedCharacterLayout: (value: string) => void;
  setPinnedCharacterOrder: (value: any) => void;
  setPluginPresets: (value: any) => void;
  setPromptSettings: (value: any) => void;
  setProviderSettings: (value: any) => void;
  setReopenPreviousChat: (value: boolean) => void;
  setSearchEngine: (value: string) => void;
  setSentFirstMessage: (value: boolean) => void;
  setSideChatSettings: (value: any) => void;
  setSidebarColorHue: (value: any) => void;
  setSidebarWidth: (value: string) => void;
  setSoundMode: (value: boolean) => void;
  setStreaming: (value: boolean) => void;
  setSuggestKeywords: (value: boolean) => void;
  setTitleGenerationSettings: (value: any) => void;
  setUserInstalledModelIDs: (value: any) => void;
  setUserPluginSettings: (value: any) => void;
  setUserProfiles: (value: any[]) => void;
}): SyncedSettings {
  return {
    fontSize: localSetting("preferences", "TM_useFontSize", setFontSize),
    hiddenButtons: localSetting("preferences", "TM_useHiddenButtons", setHiddenButtons),
    actionButtonsLabel: localSetting(
      "preferences",
      "TM_useActionButtonsLabel",
      setActionButtonsLabel,
    ),
    userProfiles: localSetting("profile", "TM_useUserProfiles", (userProfiles: any) => {
      const { userProfiles: migratedProfiles } = migrateUserProfileAPIKeys(userProfiles);
      setUserProfiles(migratedProfiles);
    }),
    streaming: localSetting("preferences", "TM_useStreaming", setStreaming),
    automaticTitle: localSetting("preferences", "TM_useAutomaticTitle", setAutomaticTitle),
    titleGenerationSettings: localSetting(
      "preferences",
      "TM_useTitleGenerationSettings",
      setTitleGenerationSettings,
    ),
    sideChatSettings: localSetting("preferences", "TM_useSideChatSettings", setSideChatSettings),
    suggestKeywords: localSetting("preferences", "TM_useSuggestKeywords", setSuggestKeywords),
    contextSummarySettings: localSetting(
      "preferences",
      "TM_useContextSummarySettings",
      setContextSummarySettings,
    ),
    finalizeResponseSettings: localSetting(
      "preferences",
      "TM_useFinalizeResponseSettings",
      setFinalizeResponseSettings,
    ),
    enableEnhancedRendering: localSetting(
      "preferences",
      "TM_useEnhancedRendering",
      setEnhancedRendering,
    ),
    searchEngine: localSetting("preferences", "TM_useSearchEngine", setSearchEngine),
    defaultModel: localSetting("modelSettings", "TM_useDefaultModel", setDefaultModel),
    defaultSystemMessage: localSetting(
      "modelSettings",
      "TM_useDefaultSystemMessage",
      setDefaultSystemMessage,
    ),
    defaultModelParameters: localSetting(
      "modelSettings",
      "TM_useDefaultModelParameters",
      mergeInto(setDefaultModelParameters),
    ),
    userInstalledModelIDs: localSetting(
      "modelSettings",
      "TM_useUserInstalledModelIDs",
      setUserInstalledModelIDs,
    ),
    modelsSettings: localSetting(
      "modelSettings",
      "TM_useModelsSettings",
      mergeInto(setModelsSettings),
    ),
    dismissedNewModelIDs: localSetting(
      "modelSettings",
      "TM_useDismissedNewModelIDs",
      setDismissedNewModelIDs,
    ),
    modelPresets: localSetting("modelSettings", "TM_useModelPresets", setModelPresets),
    keyboardShortcuts: localSetting(
      "keyboardShortcuts",
      "TM_useKeyboardShortcuts",
      setKeyboardShortcuts,
    ),
    customModels: localSetting("customModels", "TM_useCustomModels", setCustomModels),
    latestSeenUpdate: localSetting(
      "latestSeenUpdate",
      "TM_useLatestSeenUpdate",
      setLatestSeenUpdate,
    ),
    customSearchEngineID: localSetting(
      "pluginSettings",
      "TM_useCustomSearchEngineID",
      setCustomSearchEngineID,
    ),
    customSearchAPIKey: localSetting(
      "pluginSettings",
      "TM_useCustomSearchAPIKey",
      setCustomSearchAPIKey,
    ),
    userPluginSettings: localSetting(
      "pluginSettings",
      "TM_useUserPluginSettings",
      mergeInto(setUserPluginSettings),
    ),
    pluginPresets: localSetting("pluginSettings", "TM_usePluginPresets", setPluginPresets),
    characterSettings: localSetting(
      "characters",
      "TM_useCharacterSettings",
      mergeInto(setCharacterSettings),
    ),
    pinnedCharacterOrder: localSetting(
      "characters",
      "TM_usePinnedCharacterOrder",
      setPinnedCharacterOrder,
    ),
    pinnedCharacterLayout: localSetting(
      "characters",
      "TM_usePinnedCharacterLayout",
      setPinnedCharacterLayout,
    ),
    promptSettings: localSetting("prompts", "TM_usePromptSettings", mergeInto(setPromptSettings)),
    extensionURLs: localSetting("preferences", "TM_useExtensionURLs", setExtensionURLs),
    providerSettings: localSetting("apiKeys", "TM_useProviderSettings", setProviderSettings),
    licenseKey: localSetting("apiKeys", "TM_useLicenseKey", (licenseKey: string) => {
      if (licenseKey) {
        setLicenseKey(licenseKey);
      }
    }),
    sentFirstMessage: localSetting("preferences", "TM_useSentFirstMessage", setSentFirstMessage),
    dismissedOnboarding: localSetting(
      "preferences",
      "TM_useDismissedOnboarding",
      setDismissedOnboarding,
    ),
    soundMode: localSetting("preferences", "TM_useSoundMode", setSoundMode),
    reopenPreviousChat: localSetting(
      "preferences",
      "TM_useReopenPreviousChat",
      setReopenPreviousChat,
    ),
    autoArchiveOldChats: localSetting(
      "preferences",
      "TM_useAutoArchiveOldChats",
      setAutoArchiveOldChats,
    ),
    autoDeleteArchivedChats: localSetting(
      "preferences",
      "TM_useAutoDeleteArchivedChats",
      setAutoDeleteArchivedChats,
    ),
    customNumberMessagesToLoad: localSetting(
      "preferences",
      "TM_useCustomNumberMessagesToLoad",
      setCustomNumberMessagesToLoad,
    ),
    queueDelaySeconds: localSetting("preferences", "TM_useQueueDelaySeconds", setQueueDelaySeconds),
    sidebarColorHue: localSetting("preferences", "TM_useSidebarColorHue", setSidebarColorHue),
    compactSidebarLine: localSetting(
      "preferences",
      "TM_useCompactSidebarLine",
      setCompactSidebarLine,
    ),
    sidebarWidth: localSetting("preferences", "TM_useSidebarWidth", setSidebarWidth),
    contentWidth: localSetting("preferences", "TM_useContentWidth", setContentWidth),
    userMCPConnections: {
      updater: setUserMcpConnections,
      section: "pluginSettings",
      indexDBStorageKey: "TM_useUserMCPConnections",
    },
    memorySettings: localSetting("preferences", "TM_useMemorySettings", setMemorySettings),
  };
}
