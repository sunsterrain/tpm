import "./ChatStorage.jsx";
import "./Toolbox.jsx";
import "@lingui/core";
import "lodash";
import "fast-json-stable-stringify";
import "@sentry/browser";
import { createContext, useContext } from "react";
import { createSerialQueue } from "./ChatUtilities.jsx";
import "./state/ApplicationConstants.jsx";
import "./state/SyncResponseParser.jsx";
import { createPersistedState } from "./LocalState.jsx";
import "./Storage.jsx";
import "@lingui/react";
import "./agents/UserCharactersHook.jsx";
import "./plugins/InstalledPluginsHook.jsx";
import "./data/ExampleChatData.jsx";
import "./state/ServerHostConfigContext.jsx";
import "./plugins/UserMcpConnectionsHook.jsx";
import "./agents/MemoryCommandRuntime.jsx";
import "./providers/DefaultModelParametersHook.jsx";
import "object-sizeof";
import "./SessionParts/handleRemoteResponsesLocalResponses.jsx";
import "./SessionParts/handleRemoteMessagesLocalMessages.jsx";
const serialQueue = createSerialQueue();
import "./SessionParts/handleSyncQueueRefRerunRequestedRef.jsx";
import "./SessionParts/handleChatsEpoch.jsx";
import "./SessionParts/handleChatUploadsAckedChatIDs.jsx";
import "./SessionParts/handleEpochUpdatedChats.jsx";
import "./SessionParts/data/USER_MEMORIES_STORAGE_KEY.jsx";
import "./SessionParts/data/UPDATE_USER_MEMORIES_EVENT.jsx";
import "./SessionParts/helpers/deleteAllSyncBases.jsx";
import "./SessionParts/helpers/handleUploadsPatchesEnabled.jsx";
import "./SessionParts/data/thisSyncTooMuchDataToMessage.jsx";
import "./SessionParts/data/thereErrorSyncingDataMessage.jsx";
import "./SessionParts/helpers/getUnackedPatchChatIds.jsx";
import "./SessionParts/helpers/compareChatsForSync.jsx";
import "./SessionParts/helpers/logResolvedChatConflict.jsx";
import "./SessionHandlers/sessionProviderMemo.jsx";
import "./SessionHandlers/uploadLocalBlobs.jsx";
import "./SessionHandlers/sync.jsx";
import "./SessionHandlers/resetUserSettings.jsx";
import { useUserMemories } from "./SessionParts/hooks/useUserMemories.jsx";
import { SessionProvider } from "./SessionParts/views/SessionProvider.jsx";
export { getChatId } from "./SessionParts/helpers/getChatId.jsx";
export { handleUploadsPatchesEnabled } from "./SessionParts/helpers/handleUploadsPatchesEnabled.jsx";
export { getUnackedPatchChatIds } from "./SessionParts/helpers/getUnackedPatchChatIds.jsx";
const SessionContext = createContext();
const useSyncStats = createPersistedState("useSyncStats");
const useFolderList = createPersistedState("useFolderList");
const useDeletedFolderIDs = createPersistedState("useDeletedFolderIDs");
const useDeletedChatIDs = createPersistedState("useDeletedChatIDs");
const useDeletedPromptIDs = createPersistedState("useDeletedPromptIDs");
const useDeletedCharacterIDs = createPersistedState("useDeletedCharacterIDs");
const useLastVerifiedToken = createPersistedState("useLastVerifiedToken");
const useSyncSettingsEnabledMap = createPersistedState(
  "useSyncSettingsEnabledMap",
);
const useStateUpdateHistory = createPersistedState("useStateUpdateHistory");
const useDeletedPluginIDs = createPersistedState("useDeletedPluginIDs");
const useDeletedMemoryIDs = createPersistedState("useDeletedMemoryIDs");
const useKeyboardShortcuts = createPersistedState("useKeyboardShortcuts");
const useDefaultModel = createPersistedState("useDefaultModel");
const useDefaultSystemMessage = createPersistedState("useDefaultSystemMessage");
const useStreaming = createPersistedState("useStreaming");
const useAutomaticTitle = createPersistedState("useAutomaticTitle");
const useSuggestKeywords = createPersistedState("useSuggestKeywords");
const useContextSummarySettings = createPersistedState(
  "useContextSummarySettings",
);
const useFinalizeResponseSettings = createPersistedState(
  "useFinalizeResponseSettings",
);
const useEnhancedRendering = createPersistedState("useEnhancedRendering");
const useSearchEngine = createPersistedState("useSearchEngine");
const useUserProfiles = createPersistedState("useUserProfiles");
const useCustomModels = createPersistedState("useCustomModels");
const useLatestSeenUpdate = createPersistedState("useLatestSeenUpdate");
const useHiddenButtons = createPersistedState("useHiddenButtons");
const useActionButtonsLabel = createPersistedState("useActionButtonsLabel");
const useFontSize = createPersistedState("useFontSize");
const useCustomSearchEngineID = createPersistedState("useCustomSearchEngineID");
const useCustomSearchAPIKey = createPersistedState("useCustomSearchAPIKey");
const useUserPluginSettings = createPersistedState("useUserPluginSettings");
const usePluginPresets = createPersistedState("usePluginPresets");
const useCharacterSettings = createPersistedState("useCharacterSettings");
const usePinnedCharacterOrder = createPersistedState("usePinnedCharacterOrder");
const usePinnedCharacterLayout = createPersistedState(
  "usePinnedCharacterLayout",
);
const usePromptSettings = createPersistedState("usePromptSettings");
const useExtensionURLs = createPersistedState("useExtensionURLs");
const useProviderSettings = createPersistedState("useProviderSettings");
const useSyncInitiatedOnDevice = createPersistedState(
  "useSyncInitiatedOnDevice",
);
const useLicenseKey = createPersistedState("useLicenseKey");
const useSentFirstMessage = createPersistedState("useSentFirstMessage");
const useDismissedOnboarding = createPersistedState("useDismissedOnboarding");
const useTitleGenerationSettings = createPersistedState(
  "useTitleGenerationSettings",
);
const useSideChatSettings = createPersistedState("useSideChatSettings");
const useSoundMode = createPersistedState("useSoundMode");
const useReopenPreviousChat = createPersistedState("useReopenPreviousChat");
const useAutoArchiveOldChats = createPersistedState("useAutoArchiveOldChats");
const useAutoDeleteArchivedChats = createPersistedState(
  "useAutoDeleteArchivedChats",
);
const useCustomNumberMessagesToLoad = createPersistedState(
  "useCustomNumberMessagesToLoad",
);
const persistedState = createPersistedState("useQueueDelaySeconds");
const useSidebarColorHue = createPersistedState("useSidebarColorHue");
const useCompactSidebarLine = createPersistedState("useCompactSidebarLine");
const useSidebarWidth = createPersistedState("useSidebarWidth");
const useContentWidth = createPersistedState("useContentWidth");
const useModelsSettings = createPersistedState("useModelsSettings");
const useUserInstalledModelIDs = createPersistedState(
  "useUserInstalledModelIDs",
);
const useDismissedNewModelIDs = createPersistedState("useDismissedNewModelIDs");
const useModelPresets = createPersistedState("useModelPresets");
const useMemorySettings = createPersistedState("useMemorySettings");
class SyncUploadError extends Error {}
class UnexpectedUploadError extends Error {}
const useSession = () => useContext(SessionContext);
export { useUserMemories };
export { SessionProvider, useSession };
export { SyncUploadError, UnexpectedUploadError };
export {
  persistedState,
  serialQueue,
  useActionButtonsLabel,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
  useAutomaticTitle,
  useCharacterSettings,
  useCompactSidebarLine,
  useContentWidth,
  useContextSummarySettings,
  useCustomModels,
  useCustomNumberMessagesToLoad,
  useCustomSearchAPIKey,
  useCustomSearchEngineID,
  useDefaultModel,
  useDefaultSystemMessage,
  useDeletedCharacterIDs,
  useDeletedChatIDs,
  useDeletedFolderIDs,
  useDeletedMemoryIDs,
  useDeletedPluginIDs,
  useDeletedPromptIDs,
  useDismissedNewModelIDs,
  useDismissedOnboarding,
  useEnhancedRendering,
  useExtensionURLs,
  useFinalizeResponseSettings,
  useFolderList,
  useFontSize,
  useHiddenButtons,
  useKeyboardShortcuts,
  useLastVerifiedToken,
  useLatestSeenUpdate,
  useLicenseKey,
  useMemorySettings,
  useModelPresets,
  useModelsSettings,
  usePinnedCharacterLayout,
  usePinnedCharacterOrder,
  usePluginPresets,
  usePromptSettings,
  useProviderSettings,
  useReopenPreviousChat,
  useSearchEngine,
  useSentFirstMessage,
  useSideChatSettings,
  useSidebarColorHue,
  useSidebarWidth,
  useSoundMode,
  useStateUpdateHistory,
  useStreaming,
  useSuggestKeywords,
  useSyncInitiatedOnDevice,
  useSyncSettingsEnabledMap,
  useSyncStats,
  useTitleGenerationSettings,
  useUserInstalledModelIDs,
  useUserPluginSettings,
  useUserProfiles,
  SessionContext,
};
