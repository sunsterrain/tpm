import "react/jsx-runtime";
import "./state/EventEmitterAdapter.jsx";
import "./state/AsyncPriorityQueue.jsx";
import "./ChatStorage.jsx";
import "./ChatStorage.jsx";
import { ToolboxSection4 as ToolboxSection4Import } from "./Toolbox.jsx";
import "@lingui/core";
import "lodash";
import "fast-json-stable-stringify";
import "@sentry/browser";
import * as React from "react";
import { createContext } from "react";
import { createSerialQueue } from "./ChatUtilities.jsx";
import "./state/ApplicationConstants.jsx";
import "./state/SyncResponseParser.jsx";
import "./Toolbox.jsx";
import "./state/SyncResponseParser.jsx";
import { LocalState } from "./LocalState.jsx";
import "./Storage.jsx";
import { SyncResponseParserSection2 as SyncResponseParserSection2Import } from "./state/SyncResponseParser.jsx";
import "js-cookie";
import "@lingui/react";
import "./state/SyncResponseParser.jsx";
import "./agents/UserCharactersHook.jsx";
import "./plugins/InstalledPluginsHook.jsx";
import "./data/ExampleChatData.jsx";
import "./ChatStorage.jsx";
import "./state/ServerHostConfigContext.jsx";
import "./plugins/UserMcpConnectionsHook.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "./agents/MemoryCommandRuntime.jsx";
import "./agents/MemoryCommandRuntime.jsx";
import "./agents/MemoryCommandRuntime.jsx";
import "./providers/DefaultModelParametersHook.jsx";
import * as ObjectSizeofImport from "object-sizeof";
import { ChatStorageSection5 as ChatStorageSection5Import } from "./ChatStorage.jsx";
var ToolboxSection4 = ToolboxSection4Import;
var SyncResponseParserSection2 = SyncResponseParserSection2Import;
import "./SessionParts/handleRemoteResponsesLocalResponses.jsx";
import "./SessionParts/handleRemoteMessagesLocalMessages.jsx";
MemoryCommandRuntimeApiImport;
let serialQueue = createSerialQueue();
ObjectSizeofImport;
import "./SessionParts/handleSyncQueueRefRerunRequestedRef.jsx";
var ChatStorageSection5 = ChatStorageSection5Import;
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
let useSyncStats = LocalState("useSyncStats");
let useFolderList = LocalState("useFolderList");
let useDeletedFolderIDs = LocalState("useDeletedFolderIDs");
let useDeletedChatIDs = LocalState("useDeletedChatIDs");
let useDeletedPromptIDs = LocalState("useDeletedPromptIDs");
let useDeletedCharacterIDs = LocalState("useDeletedCharacterIDs");
let useLastVerifiedToken = LocalState("useLastVerifiedToken");
let useSyncSettingsEnabledMap = LocalState("useSyncSettingsEnabledMap");
let useStateUpdateHistory = LocalState("useStateUpdateHistory");
let useDeletedPluginIDs = LocalState("useDeletedPluginIDs");
let useDeletedMemoryIDs = LocalState("useDeletedMemoryIDs");
let useKeyboardShortcuts = LocalState("useKeyboardShortcuts");
let useDefaultModel = LocalState("useDefaultModel");
let useDefaultSystemMessage = LocalState("useDefaultSystemMessage");
let useStreaming = LocalState("useStreaming");
let useAutomaticTitle = LocalState("useAutomaticTitle");
let useSuggestKeywords = LocalState("useSuggestKeywords");
let useContextSummarySettings = LocalState("useContextSummarySettings");
let useFinalizeResponseSettings = LocalState("useFinalizeResponseSettings");
let useEnhancedRendering = LocalState("useEnhancedRendering");
let useSearchEngine = LocalState("useSearchEngine");
let useUserProfiles = LocalState("useUserProfiles");
let useCustomModels = LocalState("useCustomModels");
let useLatestSeenUpdate = LocalState("useLatestSeenUpdate");
let useHiddenButtons = LocalState("useHiddenButtons");
let useActionButtonsLabel = LocalState("useActionButtonsLabel");
let useFontSize = LocalState("useFontSize");
let useCustomSearchEngineID = LocalState("useCustomSearchEngineID");
let useCustomSearchAPIKey = LocalState("useCustomSearchAPIKey");
let useUserPluginSettings = LocalState("useUserPluginSettings");
let usePluginPresets = LocalState("usePluginPresets");
let useCharacterSettings = LocalState("useCharacterSettings");
let usePinnedCharacterOrder = LocalState("usePinnedCharacterOrder");
let usePinnedCharacterLayout = LocalState("usePinnedCharacterLayout");
let usePromptSettings = LocalState("usePromptSettings");
let useExtensionURLs = LocalState("useExtensionURLs");
let useProviderSettings = LocalState("useProviderSettings");
let useSyncInitiatedOnDevice = LocalState("useSyncInitiatedOnDevice");
let useLicenseKey = LocalState("useLicenseKey");
let useSentFirstMessage = LocalState("useSentFirstMessage");
let useDismissedOnboarding = LocalState("useDismissedOnboarding");
let useTitleGenerationSettings = LocalState("useTitleGenerationSettings");
let useSideChatSettings = LocalState("useSideChatSettings");
let useSoundMode = LocalState("useSoundMode");
let useReopenPreviousChat = LocalState("useReopenPreviousChat");
let useAutoArchiveOldChats = LocalState("useAutoArchiveOldChats");
let useAutoDeleteArchivedChats = LocalState("useAutoDeleteArchivedChats");
let useCustomNumberMessagesToLoad = LocalState("useCustomNumberMessagesToLoad");
let callback3 = LocalState("useQueueDelaySeconds");
let useSidebarColorHue = LocalState("useSidebarColorHue");
let useCompactSidebarLine = LocalState("useCompactSidebarLine");
let useSidebarWidth = LocalState("useSidebarWidth");
let useContentWidth = LocalState("useContentWidth");
let useModelsSettings = LocalState("useModelsSettings");
let useUserInstalledModelIDs = LocalState("useUserInstalledModelIDs");
let useDismissedNewModelIDs = LocalState("useDismissedNewModelIDs");
let useModelPresets = LocalState("useModelPresets");
let useMemorySettings = LocalState("useMemorySettings");
class value8 extends Error {}
class value9 extends Error {}
const useSession = () => React.useContext(value7);
export { ChatStorageSection5 };
export { useUserMemories };
export { SessionProvider, useSession };
export { ToolboxSection4, value8, value9 };
export {
  SyncResponseParserSection2,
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
