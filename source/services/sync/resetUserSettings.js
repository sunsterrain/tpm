import {
  defaultModelId,
  suggestedModelIds,
  defaultModelParameters,
} from "../../features/models/modelDefaults.js";
import { chatTitlePrompt, defaultSystemPrompt } from "../../features/chat/generation/prompts.js";
import { keyboardShortcuts } from "../../features/settings/settingsDefaults.js";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../../features/chat/history/chatList.js";
import { DEFAULT_QUEUE_DELAY_SECONDS } from "../../features/chat/generation/requestPreparation.js";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../shared/utils/colors.js";
import { defaultUnpinnedActions } from "../../shared/constants/defaultUnpinnedActions.js";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
  DEFAULT_CONTENT_WIDTH,
} from "../../shared/constants/ApplicationConstants.js";
import { DEFAULT_MEMORY_SETTINGS } from "../../features/agents/MemoryCommandRuntime.js";

export async function resetUserSettings({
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
  setKeyboardShortcuts(keyboardShortcuts);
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
  setQueueDelaySeconds(DEFAULT_QUEUE_DELAY_SECONDS);
  setSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
  setCompactSidebarLine(false);
  setSidebarWidth("");
  setContentWidth(DEFAULT_CONTENT_WIDTH);
  setUserMcpConnections([]);
  setDefaultModelParameters(defaultModelParameters);
}
