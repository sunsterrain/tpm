import "react/jsx-runtime";
import "./ChatStorage.jsx";
import "./Toolbox.jsx";
import "@lingui/core";
import "lodash";
import "fast-json-stable-stringify";
import "@sentry/browser";
import * as React from "react";
import { createContext } from "react";
import { createSerialQueue } from "./ChatUtilities.jsx";
import "./state/ApplicationConstants.jsx";
import "./state/SyncResponseParser.jsx";
import { createPersistedState } from "./LocalState.jsx";
import "./Storage.jsx";
import "js-cookie";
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
let serialQueue = createSerialQueue();
import "./SessionParts/handleSyncQueueRefRerunRequestedRef.jsx";
import "./SessionParts/handleChatsEpoch.jsx";
import "./SessionParts/handleChatUploadsAckedChatIDs.jsx";
import "./SessionParts/handleEpochUpdatedChats.jsx";
import "./SessionParts/data/text.jsx";
import "./SessionParts/data/text2.jsx";
import "./SessionParts/helpers/callback2.jsx";
import "./SessionParts/helpers/handleUploadsPatchesEnabled.jsx";
import "./SessionParts/data/messageZ8x6z3.jsx";
import "./SessionParts/data/messageHzceqz.jsx";
import "./SessionParts/helpers/getUnackedPatchChatIds.jsx";
import "./SessionParts/helpers/callback5.jsx";
import "./SessionParts/helpers/callback6.jsx";
import "./SessionHandlers/sessionProviderMemo.jsx";
import "./SessionHandlers/sessionProviderCallback.jsx";
import "./SessionHandlers/sessionProviderCallback2.jsx";
import "./SessionHandlers/sessionProviderCallback3.jsx";
import { useUserMemories } from "./SessionParts/hooks/useUserMemories.jsx";
import { SessionProvider } from "./SessionParts/views/SessionProvider.jsx";
export { getChatId } from "./SessionParts/helpers/getChatId.jsx";
export { handleUploadsPatchesEnabled } from "./SessionParts/helpers/handleUploadsPatchesEnabled.jsx";
export { getUnackedPatchChatIds } from "./SessionParts/helpers/getUnackedPatchChatIds.jsx";
let value7 = createContext();
let useSyncStats = createPersistedState("useSyncStats");
let useFolderList = createPersistedState("useFolderList");
let useDeletedFolderIDs = createPersistedState("useDeletedFolderIDs");
let useDeletedChatIDs = createPersistedState("useDeletedChatIDs");
let useDeletedPromptIDs = createPersistedState("useDeletedPromptIDs");
let useDeletedCharacterIDs = createPersistedState("useDeletedCharacterIDs");
let useLastVerifiedToken = createPersistedState("useLastVerifiedToken");
let useSyncSettingsEnabledMap = createPersistedState(
  "useSyncSettingsEnabledMap",
);
let useStateUpdateHistory = createPersistedState("useStateUpdateHistory");
let useDeletedPluginIDs = createPersistedState("useDeletedPluginIDs");
let useDeletedMemoryIDs = createPersistedState("useDeletedMemoryIDs");
let useKeyboardShortcuts = createPersistedState("useKeyboardShortcuts");
let useDefaultModel = createPersistedState("useDefaultModel");
let useDefaultSystemMessage = createPersistedState("useDefaultSystemMessage");
let useStreaming = createPersistedState("useStreaming");
let useAutomaticTitle = createPersistedState("useAutomaticTitle");
let useSuggestKeywords = createPersistedState("useSuggestKeywords");
let useContextSummarySettings = createPersistedState(
  "useContextSummarySettings",
);
let useFinalizeResponseSettings = createPersistedState(
  "useFinalizeResponseSettings",
);
let useEnhancedRendering = createPersistedState("useEnhancedRendering");
let useSearchEngine = createPersistedState("useSearchEngine");
let useUserProfiles = createPersistedState("useUserProfiles");
let useCustomModels = createPersistedState("useCustomModels");
let useLatestSeenUpdate = createPersistedState("useLatestSeenUpdate");
let useHiddenButtons = createPersistedState("useHiddenButtons");
let useActionButtonsLabel = createPersistedState("useActionButtonsLabel");
let useFontSize = createPersistedState("useFontSize");
let useCustomSearchEngineID = createPersistedState("useCustomSearchEngineID");
let useCustomSearchAPIKey = createPersistedState("useCustomSearchAPIKey");
let useUserPluginSettings = createPersistedState("useUserPluginSettings");
let usePluginPresets = createPersistedState("usePluginPresets");
let useCharacterSettings = createPersistedState("useCharacterSettings");
let usePinnedCharacterOrder = createPersistedState("usePinnedCharacterOrder");
let usePinnedCharacterLayout = createPersistedState("usePinnedCharacterLayout");
let usePromptSettings = createPersistedState("usePromptSettings");
let useExtensionURLs = createPersistedState("useExtensionURLs");
let useProviderSettings = createPersistedState("useProviderSettings");
let useSyncInitiatedOnDevice = createPersistedState("useSyncInitiatedOnDevice");
let useLicenseKey = createPersistedState("useLicenseKey");
let useSentFirstMessage = createPersistedState("useSentFirstMessage");
let useDismissedOnboarding = createPersistedState("useDismissedOnboarding");
let useTitleGenerationSettings = createPersistedState(
  "useTitleGenerationSettings",
);
let useSideChatSettings = createPersistedState("useSideChatSettings");
let useSoundMode = createPersistedState("useSoundMode");
let useReopenPreviousChat = createPersistedState("useReopenPreviousChat");
let useAutoArchiveOldChats = createPersistedState("useAutoArchiveOldChats");
let useAutoDeleteArchivedChats = createPersistedState(
  "useAutoDeleteArchivedChats",
);
let useCustomNumberMessagesToLoad = createPersistedState(
  "useCustomNumberMessagesToLoad",
);
let callback3 = createPersistedState("useQueueDelaySeconds");
let useSidebarColorHue = createPersistedState("useSidebarColorHue");
let useCompactSidebarLine = createPersistedState("useCompactSidebarLine");
let useSidebarWidth = createPersistedState("useSidebarWidth");
let useContentWidth = createPersistedState("useContentWidth");
let useModelsSettings = createPersistedState("useModelsSettings");
let useUserInstalledModelIDs = createPersistedState("useUserInstalledModelIDs");
let useDismissedNewModelIDs = createPersistedState("useDismissedNewModelIDs");
let useModelPresets = createPersistedState("useModelPresets");
let useMemorySettings = createPersistedState("useMemorySettings");
class SyncUploadError extends Error {}
class UnexpectedUploadError extends Error {}
const useSession = () => React.useContext(value7);
export { useUserMemories };
export { SessionProvider, useSession };
export { SyncUploadError, UnexpectedUploadError };
export {
  callback3,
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
  value7,
};
