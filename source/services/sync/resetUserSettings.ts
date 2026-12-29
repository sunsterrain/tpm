import type { ModelParameters } from "../../shared/types";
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
  setQueueDelaySeconds: (value: number) => void;
  setUserMcpConnections: (value: any) => void;
  setActionButtonsLabel: (value: boolean) => void;
  setAutoArchiveOldChats: (value: string) => void;
  setAutoDeleteArchivedChats: (value: string) => void;
  setAutomaticTitle: (value: boolean) => void;
  setCharacterSettings: (value: any) => void;
  setCompactSidebarLine: (value: boolean) => void;
  setContentWidth: (value: number) => void;
  setContextSummarySettings: (value: { enabled: boolean; prompt: string }) => void;
  setCustomModels: (value: any) => void;
  setCustomNumberMessagesToLoad: (value: number) => void;
  setCustomSearchAPIKey: (value: string) => void;
  setCustomSearchEngineID: (value: string) => void;
  setDefaultModel: (value: string) => void;
  setDefaultModelParameters: (value: ModelParameters) => void;
  setDefaultSystemMessage: (value: string) => void;
  setDeletedMemoryIDs: (
    nextStateOrUpdater: string[] | ((previousState: string[]) => string[]),
  ) => void;
  setDismissedNewModelIDs: (value: any) => void;
  setDismissedOnboarding: (value: boolean) => void;
  setExtensionURLs: (value: any) => void;
  setFinalizeResponseSettings: (value: { prompt: string }) => void;
  setFontSize: (value: string) => void;
  setHiddenButtons: (value: string[]) => void;
  setKeyboardShortcuts: (value: any) => void;
  setLatestSeenUpdate: (value: any) => void;
  setLicenseKey: (value: string) => void;
  setMemorySettings: (value: {
    enableGlobal: boolean;
    enableAgent: boolean;
    enableProject: boolean;
  }) => void;
  setModelPresets: (value: any) => void;
  setModelsSettings: (value: any) => void;
  setPinnedCharacterLayout: (value: string) => void;
  setPinnedCharacterOrder: (value: any) => void;
  setPromptSettings: (value: any) => void;
  setProviderSettings: (value: any) => void;
  setReopenPreviousChat: (value: boolean) => void;
  setSearchEngine: (value: string) => void;
  setSentFirstMessage: (value: boolean) => void;
  setSideChatSettings: (value: { model: string }) => void;
  setSidebarColorHue: (value: number) => void;
  setSidebarWidth: (value: string) => void;
  setSoundMode: (value: boolean) => void;
  setStreaming: (value: boolean) => void;
  setSuggestKeywords: (value: boolean) => void;
  setTitleGenerationSettings: (value: { prompt: string; model: string }) => void;
  setUserInstalledModelIDs: (value: string[]) => void;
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
