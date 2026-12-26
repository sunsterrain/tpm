import { migrateUserProfileAPIKeys } from "../storage/legacyStorage.js";

const localSetting = (section, localStorageKey, updater) => ({ updater, section, localStorageKey });

/** For settings that are objects: a synced change is added to what is already there. */
const mergeInto = (setSettings) => (updates) =>
  setSettings((previousSettings) => ({ ...previousSettings, ...updates }));

/**
 * What the sync needs to know about each setting: how to change it, which section of the synced data
 * it belongs to and where it is stored on this device.
 *
 * @returns {import("../../shared/types").SyncedSettings}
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
}) {
  return {
    fontSize: localSetting("preferences", "TM_useFontSize", setFontSize),
    hiddenButtons: localSetting("preferences", "TM_useHiddenButtons", setHiddenButtons),
    actionButtonsLabel: localSetting(
      "preferences",
      "TM_useActionButtonsLabel",
      setActionButtonsLabel,
    ),
    userProfiles: localSetting("profile", "TM_useUserProfiles", (userProfiles) => {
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
    licenseKey: localSetting("apiKeys", "TM_useLicenseKey", (licenseKey) => {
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
