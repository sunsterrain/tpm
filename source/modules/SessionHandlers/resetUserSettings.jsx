import {
  defaultUnpinnedActions,
  chatTitlePrompt,
  defaultModelId,
  defaultSystemPrompt,
  suggestedModelIds,
  keyboardShortcuts as ChatUtilities_keyboardShortcuts,
  DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  DEFAULT_QUEUE_DELAY_SECONDS,
  DEFAULT_SIDEBAR_COLOR_HUE,
  defaultModelParameters,
} from "../ChatUtilities.jsx";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
  DEFAULT_CONTENT_WIDTH,
} from "../state/ApplicationConstants.jsx";
import { DEFAULT_MEMORY_SETTINGS } from "../agents/MemoryCommandRuntime.jsx";
export async function resetUserSettings({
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
  setDeletedMemoryIDs,
  setDismissedNewModelIDs,
  setDismissedOnboarding,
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
  setUserMemories,
  setUserPluginSettings,
  setUserProfiles,
}) {
  setFontSize("small");
  setHiddenButtons(defaultUnpinnedActions);
  setActionButtonsLabel(true);
  setUserProfiles([]);
  setStreaming(true);
  setAutomaticTitle(true);
  setTitleGenerationSettings({
    prompt: chatTitlePrompt,
    model: "",
  });
  setSideChatSettings({
    model: "",
  });
  setSuggestKeywords(true);
  setContextSummarySettings({
    enabled: true,
    prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
  });
  setFinalizeResponseSettings({
    prompt: FINALIZE_RESPONSES_PROMPT,
  });
  setMemorySettings(DEFAULT_MEMORY_SETTINGS);
  setUserMemories([]);
  setDeletedMemoryIDs([]);
  setSearchEngine("google");
  setDefaultModel(defaultModelId);
  setDefaultSystemMessage(defaultSystemPrompt);
  setUserInstalledModelIDs(suggestedModelIds);
  setModelsSettings({});
  setDismissedNewModelIDs([]);
  setModelPresets([]);
  setKeyboardShortcuts(ChatUtilities_keyboardShortcuts);
  setCustomModels([]);
  setLatestSeenUpdate(null);
  setCustomSearchEngineID("");
  setCustomSearchAPIKey("");
  setUserPluginSettings({});
  setCharacterSettings({});
  setPinnedCharacterOrder(null);
  setPinnedCharacterLayout("list");
  setPromptSettings({});
  setExtensionURLs([]);
  setProviderSettings({});
  setLicenseKey("");
  setSentFirstMessage(false);
  setDismissedOnboarding(false);
  setSoundMode(true);
  setReopenPreviousChat(false);
  setAutoArchiveOldChats("");
  setAutoDeleteArchivedChats("");
  setCustomNumberMessagesToLoad(DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD);
  updater(DEFAULT_QUEUE_DELAY_SECONDS);
  setSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
  setCompactSidebarLine(false);
  setSidebarWidth("");
  setContentWidth(DEFAULT_CONTENT_WIDTH);
  setUserMcpConnections([]);
  setDefaultModelParameters(defaultModelParameters);
}
