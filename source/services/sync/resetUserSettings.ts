import {
  defaultModelId,
  suggestedModelIds,
  defaultModelParameters,
} from "../../features/models/modelDefaults.ts";
import { chatTitlePrompt, defaultSystemPrompt } from "../../features/chat/generation/prompts.ts";
import { keyboardShortcuts } from "../../features/settings/settingsDefaults.ts";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../../features/chat/history/chatList.ts";
import { DEFAULT_QUEUE_DELAY_SECONDS } from "../../features/chat/generation/requestPreparation.ts";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../shared/utils/colors.ts";
import { defaultUnpinnedActions } from "../../shared/constants/defaultUnpinnedActions.ts";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
  DEFAULT_CONTENT_WIDTH,
} from "../../shared/constants/ApplicationConstants.ts";
import { DEFAULT_MEMORY_SETTINGS } from "../../features/agents/MemoryCommandRuntime.ts";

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
}: {
  setQueueDelaySeconds: (value: any) => void;
  setUserMcpConnections: (value: any) => void;
  setActionButtonsLabel: (value: any) => void;
  setAutoArchiveOldChats: (value: any) => void;
  setAutoDeleteArchivedChats: (value: any) => void;
  setAutomaticTitle: (value: any) => void;
  setCharacterSettings: (value: any) => void;
  setCompactSidebarLine: (value: any) => void;
  setContentWidth: (value: any) => void;
  setContextSummarySettings: (value: any) => void;
  setCustomModels: (value: any) => void;
  setCustomNumberMessagesToLoad: (value: any) => void;
  setCustomSearchAPIKey: (value: any) => void;
  setCustomSearchEngineID: (value: any) => void;
  setDefaultModel: (value: any) => void;
  setDefaultModelParameters: (value: any) => void;
  setDefaultSystemMessage: (value: any) => void;
  setDeletedMemoryIDs: (value: any) => void;
  setDismissedNewModelIDs: (value: any) => void;
  setDismissedOnboarding: (value: any) => void;
  setExtensionURLs: (value: any) => void;
  setFinalizeResponseSettings: (value: any) => void;
  setFontSize: (value: any) => void;
  setHiddenButtons: (value: any) => void;
  setKeyboardShortcuts: (value: any) => void;
  setLatestSeenUpdate: (value: any) => void;
  setLicenseKey: (value: any) => void;
  setMemorySettings: (value: any) => void;
  setModelPresets: (value: any) => void;
  setModelsSettings: (value: any) => void;
  setPinnedCharacterLayout: (value: any) => void;
  setPinnedCharacterOrder: (value: any) => void;
  setPromptSettings: (value: any) => void;
  setProviderSettings: (value: any) => void;
  setReopenPreviousChat: (value: any) => void;
  setSearchEngine: (value: any) => void;
  setSentFirstMessage: (value: any) => void;
  setSideChatSettings: (value: any) => void;
  setSidebarColorHue: (value: any) => void;
  setSidebarWidth: (value: any) => void;
  setSoundMode: (value: any) => void;
  setStreaming: (value: any) => void;
  setSuggestKeywords: (value: any) => void;
  setTitleGenerationSettings: (value: any) => void;
  setUserInstalledModelIDs: (value: any) => void;
  setUserMemories: (value: any) => void;
  setUserPluginSettings: (value: any) => void;
  setUserProfiles: (value: any) => void;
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
