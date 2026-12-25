import { migrateUserProfileAPIKeys } from "../storage/legacyStorage.js";

/** @returns {import("../../shared/types").SyncedSettings} */
export function sessionProviderMemo({
  updater,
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
    fontSize: {
      updater: setFontSize,
      section: "preferences",
      localStorageKey: "TM_useFontSize",
    },
    hiddenButtons: {
      updater: setHiddenButtons,
      section: "preferences",
      localStorageKey: "TM_useHiddenButtons",
    },
    actionButtonsLabel: {
      updater: setActionButtonsLabel,
      section: "preferences",
      localStorageKey: "TM_useActionButtonsLabel",
    },
    userProfiles: {
      updater: (userProfiles) => {
        const { userProfiles: migratedProfiles } = migrateUserProfileAPIKeys(userProfiles);
        setUserProfiles(migratedProfiles);
      },
      section: "profile",
      localStorageKey: "TM_useUserProfiles",
    },
    streaming: {
      updater: setStreaming,
      section: "preferences",
      localStorageKey: "TM_useStreaming",
    },
    automaticTitle: {
      updater: setAutomaticTitle,
      section: "preferences",
      localStorageKey: "TM_useAutomaticTitle",
    },
    titleGenerationSettings: {
      updater: setTitleGenerationSettings,
      section: "preferences",
      localStorageKey: "TM_useTitleGenerationSettings",
    },
    sideChatSettings: {
      updater: setSideChatSettings,
      section: "preferences",
      localStorageKey: "TM_useSideChatSettings",
    },
    suggestKeywords: {
      updater: setSuggestKeywords,
      section: "preferences",
      localStorageKey: "TM_useSuggestKeywords",
    },
    contextSummarySettings: {
      updater: setContextSummarySettings,
      section: "preferences",
      localStorageKey: "TM_useContextSummarySettings",
    },
    finalizeResponseSettings: {
      updater: setFinalizeResponseSettings,
      section: "preferences",
      localStorageKey: "TM_useFinalizeResponseSettings",
    },
    enableEnhancedRendering: {
      updater: setEnhancedRendering,
      section: "preferences",
      localStorageKey: "TM_useEnhancedRendering",
    },
    searchEngine: {
      updater: setSearchEngine,
      section: "preferences",
      localStorageKey: "TM_useSearchEngine",
    },
    defaultModel: {
      updater: setDefaultModel,
      section: "modelSettings",
      localStorageKey: "TM_useDefaultModel",
    },
    defaultSystemMessage: {
      updater: setDefaultSystemMessage,
      section: "modelSettings",
      localStorageKey: "TM_useDefaultSystemMessage",
    },
    defaultModelParameters: {
      updater: (updates) =>
        setDefaultModelParameters((previousDefaultModelParameters) => ({
          ...previousDefaultModelParameters,
          ...updates,
        })),
      section: "modelSettings",
      localStorageKey: "TM_useDefaultModelParameters",
    },
    userInstalledModelIDs: {
      updater: setUserInstalledModelIDs,
      section: "modelSettings",
      localStorageKey: "TM_useUserInstalledModelIDs",
    },
    modelsSettings: {
      updater: (updates) =>
        setModelsSettings((previousModelsSettings) => ({
          ...previousModelsSettings,
          ...updates,
        })),
      section: "modelSettings",
      localStorageKey: "TM_useModelsSettings",
    },
    dismissedNewModelIDs: {
      updater: setDismissedNewModelIDs,
      section: "modelSettings",
      localStorageKey: "TM_useDismissedNewModelIDs",
    },
    modelPresets: {
      updater: setModelPresets,
      section: "modelSettings",
      localStorageKey: "TM_useModelPresets",
    },
    keyboardShortcuts: {
      updater: setKeyboardShortcuts,
      section: "keyboardShortcuts",
      localStorageKey: "TM_useKeyboardShortcuts",
    },
    customModels: {
      updater: setCustomModels,
      section: "customModels",
      localStorageKey: "TM_useCustomModels",
    },
    latestSeenUpdate: {
      updater: setLatestSeenUpdate,
      section: "latestSeenUpdate",
      localStorageKey: "TM_useLatestSeenUpdate",
    },
    customSearchEngineID: {
      updater: setCustomSearchEngineID,
      section: "pluginSettings",
      localStorageKey: "TM_useCustomSearchEngineID",
    },
    customSearchAPIKey: {
      updater: setCustomSearchAPIKey,
      section: "pluginSettings",
      localStorageKey: "TM_useCustomSearchAPIKey",
    },
    userPluginSettings: {
      updater: (updates) =>
        setUserPluginSettings((previousUserPluginSettings) => ({
          ...previousUserPluginSettings,
          ...updates,
        })),
      section: "pluginSettings",
      localStorageKey: "TM_useUserPluginSettings",
    },
    pluginPresets: {
      updater: setPluginPresets,
      section: "pluginSettings",
      localStorageKey: "TM_usePluginPresets",
    },
    characterSettings: {
      updater: (updates) =>
        setCharacterSettings((previousCharacterSettings) => ({
          ...previousCharacterSettings,
          ...updates,
        })),
      section: "characters",
      localStorageKey: "TM_useCharacterSettings",
    },
    pinnedCharacterOrder: {
      updater: setPinnedCharacterOrder,
      section: "characters",
      localStorageKey: "TM_usePinnedCharacterOrder",
    },
    pinnedCharacterLayout: {
      updater: setPinnedCharacterLayout,
      section: "characters",
      localStorageKey: "TM_usePinnedCharacterLayout",
    },
    promptSettings: {
      updater: (updates) =>
        setPromptSettings((previousPromptSettings) => ({
          ...previousPromptSettings,
          ...updates,
        })),
      section: "prompts",
      localStorageKey: "TM_usePromptSettings",
    },
    extensionURLs: {
      updater: setExtensionURLs,
      section: "preferences",
      localStorageKey: "TM_useExtensionURLs",
    },
    providerSettings: {
      updater: setProviderSettings,
      section: "apiKeys",
      localStorageKey: "TM_useProviderSettings",
    },
    licenseKey: {
      updater: (licenseKey) => {
        if (licenseKey) {
          setLicenseKey(licenseKey);
        }
      },
      section: "apiKeys",
      localStorageKey: "TM_useLicenseKey",
    },
    sentFirstMessage: {
      updater: setSentFirstMessage,
      section: "preferences",
      localStorageKey: "TM_useSentFirstMessage",
    },
    dismissedOnboarding: {
      updater: setDismissedOnboarding,
      section: "preferences",
      localStorageKey: "TM_useDismissedOnboarding",
    },
    soundMode: {
      updater: setSoundMode,
      section: "preferences",
      localStorageKey: "TM_useSoundMode",
    },
    reopenPreviousChat: {
      updater: setReopenPreviousChat,
      section: "preferences",
      localStorageKey: "TM_useReopenPreviousChat",
    },
    autoArchiveOldChats: {
      updater: setAutoArchiveOldChats,
      section: "preferences",
      localStorageKey: "TM_useAutoArchiveOldChats",
    },
    autoDeleteArchivedChats: {
      updater: setAutoDeleteArchivedChats,
      section: "preferences",
      localStorageKey: "TM_useAutoDeleteArchivedChats",
    },
    customNumberMessagesToLoad: {
      updater: setCustomNumberMessagesToLoad,
      section: "preferences",
      localStorageKey: "TM_useCustomNumberMessagesToLoad",
    },
    queueDelaySeconds: {
      updater,
      section: "preferences",
      localStorageKey: "TM_useQueueDelaySeconds",
    },
    sidebarColorHue: {
      updater: setSidebarColorHue,
      section: "preferences",
      localStorageKey: "TM_useSidebarColorHue",
    },
    compactSidebarLine: {
      updater: setCompactSidebarLine,
      section: "preferences",
      localStorageKey: "TM_useCompactSidebarLine",
    },
    sidebarWidth: {
      updater: setSidebarWidth,
      section: "preferences",
      localStorageKey: "TM_useSidebarWidth",
    },
    contentWidth: {
      updater: setContentWidth,
      section: "preferences",
      localStorageKey: "TM_useContentWidth",
    },
    userMCPConnections: {
      updater: setUserMcpConnections,
      section: "pluginSettings",
      indexDBStorageKey: "TM_useUserMCPConnections",
    },
    memorySettings: {
      updater: setMemorySettings,
      section: "preferences",
      localStorageKey: "TM_useMemorySettings",
    },
  };
}
