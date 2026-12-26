import { useUserMcpConnections } from "../../features/plugins/useUserMcpConnections.js";
import {
  EMPTY_MEMORIES,
  DEFAULT_MEMORY_SETTINGS,
} from "../../features/agents/MemoryCommandRuntime.js";
import { keyboardShortcuts as defaultKeyboardShortcuts } from "../../features/settings/settingsDefaults.js";
import { defaultModelId, suggestedModelIds } from "../../features/models/modelDefaults.js";
import { defaultSystemPrompt, chatTitlePrompt } from "../../features/chat/generation/prompts.js";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../../features/chat/history/chatList.js";
import { DEFAULT_QUEUE_DELAY_SECONDS } from "../../features/chat/generation/requestPreparation.js";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../shared/utils/colors.js";
import { defaultUnpinnedActions } from "../../shared/constants/defaultUnpinnedActions.js";
import { useDefaultModelParameterSettings } from "../../features/models/useDefaultModelParameterSettings.js";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
  DEFAULT_CONTENT_WIDTH,
} from "../../shared/constants/ApplicationConstants.js";
import {
  useDefaultModel,
  useStreaming,
  useCustomModels,
  useUserInstalledModelIDs,
  useModelsSettings,
  useDismissedNewModelIDs,
  useModelPresets,
} from "../../features/models/modelPreferences.js";
import { useProviderSettings } from "../../features/providers/providerPreferences.js";
import {
  useMemorySettings,
  useCharacterSettings,
  usePinnedCharacterOrder,
  usePinnedCharacterLayout,
} from "../../features/agents/agentPreferences.js";
import {
  useUserProfiles,
  useLicenseKey,
  useSentFirstMessage,
  useDismissedOnboarding,
} from "../../features/account/accountPreferences.js";
import {
  useHiddenButtons,
  useActionButtonsLabel,
  useFontSize,
  useSidebarColorHue,
  useCompactSidebarLine,
  useSidebarWidth,
  useContentWidth,
} from "../../features/settings/appearancePreferences.js";
import {
  useKeyboardShortcuts,
  useStateUpdateHistory,
  useLatestSeenUpdate,
  useExtensionURLs,
} from "../../features/settings/appPreferences.js";
import {
  useDefaultSystemMessage,
  useAutomaticTitle,
  useSuggestKeywords,
  useContextSummarySettings,
  useFinalizeResponseSettings,
  useEnhancedRendering,
  useTitleGenerationSettings,
  useSideChatSettings,
  useSoundMode,
  useCustomNumberMessagesToLoad,
  useQueueDelaySeconds,
} from "../../features/chat/chatPreferences.js";
import {
  useReopenPreviousChat,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
} from "../../features/chat/history/chatListPreferences.js";
import { usePromptSettings } from "../../features/prompts/promptPreferences.js";
import {
  useSearchEngine,
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  useUserPluginSettings,
  usePluginPresets,
} from "../../features/plugins/pluginPreferences.js";
import { useUserMemories } from "./useUserMemories.js";

/**
 * Every setting that is synced between devices, returned as the functions that change them.
 */
export function useSyncedSettingSetters() {
  const [, setUserMcpConnections] = useUserMcpConnections();
  const { setUserMemories } = useUserMemories(EMPTY_MEMORIES);
  const [, setMemorySettings] = useMemorySettings(DEFAULT_MEMORY_SETTINGS);
  const [, setKeyboardShortcuts] = useKeyboardShortcuts(defaultKeyboardShortcuts);
  const [, setDefaultModel] = useDefaultModel(defaultModelId);
  const [, setDefaultSystemMessage] = useDefaultSystemMessage(defaultSystemPrompt);
  const { setDefaultModelParameters } = useDefaultModelParameterSettings();
  const [, setStreaming] = useStreaming(true);
  const [, setAutomaticTitle] = useAutomaticTitle(true);
  const [, setSuggestKeywords] = useSuggestKeywords(true);
  const [, setContextSummarySettings] = useContextSummarySettings({
    enabled: true,
    prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
  });
  const [, setFinalizeResponseSettings] = useFinalizeResponseSettings({
    prompt: FINALIZE_RESPONSES_PROMPT,
  });
  const [, setEnhancedRendering] = useEnhancedRendering(true);
  const [, setSearchEngine] = useSearchEngine("google");
  const [, setUserProfiles] = useUserProfiles([]);
  const [, setStateUpdateHistory] = useStateUpdateHistory({});
  const [, setCustomModels] = useCustomModels([]);
  const [, setLatestSeenUpdate] = useLatestSeenUpdate();
  const [, setHiddenButtons] = useHiddenButtons(defaultUnpinnedActions);
  const [, setActionButtonsLabel] = useActionButtonsLabel(true);
  const [, setFontSize] = useFontSize("small");
  const [, setCustomSearchEngineID] = useCustomSearchEngineID("");
  const [, setCustomSearchAPIKey] = useCustomSearchAPIKey("");
  const [, setUserPluginSettings] = useUserPluginSettings({});
  const [, setPluginPresets] = usePluginPresets([]);
  const [, setCharacterSettings] = useCharacterSettings({});
  const [, setPinnedCharacterOrder] = usePinnedCharacterOrder(null);
  const [, setPinnedCharacterLayout] = usePinnedCharacterLayout("list");
  const [, setPromptSettings] = usePromptSettings({});
  const [, setUserInstalledModelIDs] = useUserInstalledModelIDs(suggestedModelIds);
  const [, setExtensionURLs] = useExtensionURLs([]);
  const [, setProviderSettings] = useProviderSettings({});
  const [, setLicenseKey] = useLicenseKey("");
  const [, setSentFirstMessage] = useSentFirstMessage(false);
  const [, setDismissedOnboarding] = useDismissedOnboarding(false);
  const [, setTitleGenerationSettings] = useTitleGenerationSettings({
    prompt: chatTitlePrompt,
    model: "",
  });
  const [, setSideChatSettings] = useSideChatSettings({
    model: "",
  });
  const [, setSoundMode] = useSoundMode(true);
  const [, setReopenPreviousChat] = useReopenPreviousChat(false);
  const [, setAutoArchiveOldChats] = useAutoArchiveOldChats("");
  const [, setAutoDeleteArchivedChats] = useAutoDeleteArchivedChats("");
  const [, setCustomNumberMessagesToLoad] = useCustomNumberMessagesToLoad(
    DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  );
  const [, setQueueDelaySeconds] = useQueueDelaySeconds(DEFAULT_QUEUE_DELAY_SECONDS);
  const [, setSidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
  const [, setCompactSidebarLine] = useCompactSidebarLine(false);
  const [, setSidebarWidth] = useSidebarWidth("");
  const [, setContentWidth] = useContentWidth(DEFAULT_CONTENT_WIDTH);
  const [, setModelsSettings] = useModelsSettings({});
  const [, setDismissedNewModelIDs] = useDismissedNewModelIDs([]);
  const [, setModelPresets] = useModelPresets([]);
  return {
    setUserMcpConnections,
    setMemorySettings,
    setKeyboardShortcuts,
    setDefaultModel,
    setDefaultSystemMessage,
    setStreaming,
    setAutomaticTitle,
    setSuggestKeywords,
    setContextSummarySettings,
    setFinalizeResponseSettings,
    setEnhancedRendering,
    setSearchEngine,
    setUserProfiles,
    setStateUpdateHistory,
    setCustomModels,
    setLatestSeenUpdate,
    setHiddenButtons,
    setActionButtonsLabel,
    setFontSize,
    setCustomSearchEngineID,
    setCustomSearchAPIKey,
    setUserPluginSettings,
    setPluginPresets,
    setCharacterSettings,
    setPinnedCharacterOrder,
    setPinnedCharacterLayout,
    setPromptSettings,
    setUserInstalledModelIDs,
    setExtensionURLs,
    setProviderSettings,
    setLicenseKey,
    setSentFirstMessage,
    setDismissedOnboarding,
    setTitleGenerationSettings,
    setSideChatSettings,
    setSoundMode,
    setReopenPreviousChat,
    setAutoArchiveOldChats,
    setAutoDeleteArchivedChats,
    setCustomNumberMessagesToLoad,
    setQueueDelaySeconds,
    setSidebarColorHue,
    setCompactSidebarLine,
    setSidebarWidth,
    setContentWidth,
    setModelsSettings,
    setDismissedNewModelIDs,
    setModelPresets,
    setDefaultModelParameters,
    setUserMemories,
  };
}
