import "react/jsx-runtime";
import { EventEmitter } from "./state/EventEmitterAdapter.jsx";
import { AsyncPriorityQueue } from "./state/AsyncPriorityQueue.jsx";
import { getBlob } from "./ChatStorage.jsx";
import { chatStorage, withChatLock } from "./ChatStorage.jsx";
import { ToolboxSection4 as ToolboxSection4Import } from "./Toolbox.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import * as Lodash from "lodash";
import "fast-json-stable-stringify";
import { captureException, metrics } from "@sentry/browser";
import * as React from "react";
import {
  createSerialQueue,
  keyboardShortcuts as ChatUtilities_keyboardShortcuts,
  defaultModelId,
  defaultSystemPrompt,
  defaultUnpinnedActions,
  suggestedModelIds,
  chatTitlePrompt,
  DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  DEFAULT_QUEUE_DELAY_SECONDS,
  DEFAULT_SIDEBAR_COLOR_HUE,
  migrateUserProfileAPIKeys,
  tryParseJson,
  uploadChatFile,
  defaultExportSelections,
  exceedsStorageAllowance,
  buildSyncChangeSet,
  clearAllStorageEntries,
  roundTokenUsage,
  SYNC_SECTIONS,
  collectMatchingResourceIds,
  defaultModelParameters,
} from "./ChatUtilities.jsx";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
  DEFAULT_CONTENT_WIDTH,
  SYNC_CONTENT_ENCODING_HEADER,
} from "./state/ApplicationConstants.jsx";
import { parseSyncResponse } from "./state/SyncResponseParser.jsx";
import { handlePathInit2 } from "./Toolbox.jsx";
import { createSyncProgressReporter } from "./state/SyncResponseParser.jsx";
import { LocalState } from "./LocalState.jsx";
import { getAppStorage, getLocalStorage } from "./Storage.jsx";
import { SyncResponseParserSection2 as SyncResponseParserSection2Import } from "./state/SyncResponseParser.jsx";
import JsCookieJsCookie from "js-cookie";
import { useLingui } from "@lingui/react";
import { SyncResponseParser as SyncResponseParser_SyncResponseParser_f } from "./state/SyncResponseParser.jsx";
import { UserCharactersHook } from "./agents/UserCharactersHook.jsx";
import { InstalledPluginsHook } from "./plugins/InstalledPluginsHook.jsx";
import ExampleChatData from "./data/ExampleChatData.jsx";
import { recordBlobUploadOnChat } from "./ChatStorage.jsx";
import { useServerHostConfig } from "./state/ServerHostConfigContext.jsx";
import { UserMcpConnectionsHook } from "./plugins/UserMcpConnectionsHook.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "./agents/MemoryCommandRuntime.jsx";
import {
  EMPTY_MEMORIES,
  DEFAULT_MEMORY_SETTINGS,
} from "./agents/MemoryCommandRuntime.jsx";
import { filterMemoriesByScopes } from "./agents/MemoryCommandRuntime.jsx";
import { DefaultModelParametersHook } from "./providers/DefaultModelParametersHook.jsx";
import * as ObjectSizeofImport from "object-sizeof";
import { ChatStorageSection5 as ChatStorageSection5Import } from "./ChatStorage.jsx";
var ToolboxSection4 = ToolboxSection4Import;
var SyncResponseParserSection2 = SyncResponseParserSection2Import;
import "./SessionParts/handleRemoteResponsesLocalResponses.jsx";
import { handleRemoteMessagesLocalMessages } from "./SessionParts/handleRemoteMessagesLocalMessages.jsx";
MemoryCommandRuntimeApiImport;
let serialQueue = createSerialQueue();
let useUserMemories = (value = EMPTY_MEMORIES) => {
  let [state, setState] = React.useState(value),
    [flag, setFlag] = React.useState(false);
  React.useEffect(() => {
    let callback = () =>
      serialQueue(async () => {
        let value2 = await getAppStorage().get(text);
        setState(Array.isArray(value2) ? value2 : EMPTY_MEMORIES);
        setFlag(true);
      });
    callback();
    window.addEventListener(text2, callback);
    return () => {
      window.removeEventListener(text2, callback);
    };
  }, []);
  let value3 = React.useCallback(
      (callback) =>
        serialQueue(async () => {
          let value2 = await getAppStorage().get(text),
            value4 = Array.isArray(value2) ? value2 : EMPTY_MEMORIES,
            state2 =
              "function" == typeof callback ? callback(value4) : callback;
          setState(state2);
          await getAppStorage().set(text, state2);
          window.dispatchEvent(new Event(text2));
        }),
      [],
    ),
    value5 = React.useCallback(
      () =>
        serialQueue(async () => {
          let value2 = await getAppStorage().get(text);
          return Array.isArray(value2) ? value2 : EMPTY_MEMORIES;
        }),
      [],
    ),
    value6 = React.useCallback(
      ({ entity, entityID }) => {
        let value2 = Array.isArray(state) ? state : EMPTY_MEMORIES;
        return filterMemoriesByScopes({
          store: value2,
          scopes: [
            {
              scope: entity,
              entityID,
            },
          ],
        }).sort(
          (left, right) => new Date(right.updatedAt) - new Date(left.updatedAt),
        );
      },
      [state],
    );
  return {
    userMemories: state,
    setUserMemories: value3,
    loaded: flag,
    getLatestUserMemories: value5,
    getMemoriesByEntity: value6,
  };
};
ObjectSizeofImport;
import { handleSyncQueueRefRerunRequestedRef } from "./SessionParts/handleSyncQueueRefRerunRequestedRef.jsx";
var ChatStorageSection5 = ChatStorageSection5Import;
import { handleChatsEpoch } from "./SessionParts/handleChatsEpoch.jsx";
import { handleChatUploadsAckedChatIDs } from "./SessionParts/handleChatUploadsAckedChatIDs.jsx";
import { handleEpochUpdatedChats } from "./SessionParts/handleEpochUpdatedChats.jsx";
import { text } from "./SessionParts/data/text.jsx";
import { text2 } from "./SessionParts/data/text2.jsx";
import { callback2 } from "./SessionParts/helpers/callback2.jsx";
import { handleUploadsPatchesEnabled } from "./SessionParts/helpers/handleUploadsPatchesEnabled.jsx";
import { messageZ8x6z3 } from "./SessionParts/data/messageZ8x6z3.jsx";
import { messageHzceqz } from "./SessionParts/data/messageHzceqz.jsx";
import { getUnackedPatchChatIds } from "./SessionParts/helpers/getUnackedPatchChatIds.jsx";
import { callback5 } from "./SessionParts/helpers/callback5.jsx";
import { callback6 } from "./SessionParts/helpers/callback6.jsx";
export { getChatId } from "./SessionParts/helpers/getChatId.jsx";
export { handleUploadsPatchesEnabled } from "./SessionParts/helpers/handleUploadsPatchesEnabled.jsx";
export { getUnackedPatchChatIds } from "./SessionParts/helpers/getUnackedPatchChatIds.jsx";
let value7 = (0, React.createContext)();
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
function SessionProvider({ children }) {
  let serverHostConfig = useServerHostConfig(),
    [syncInitiatedOnDevice, setSyncInitiatedOnDevice] =
      useSyncInitiatedOnDevice(false),
    [syncStats, setSyncStats] = useSyncStats(null),
    [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(null),
    [folderList, setFolderList] = useFolderList([]),
    [deletedFolderIDs, setDeletedFolderIDs] = useDeletedFolderIDs([]),
    [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]),
    [text3, setText3] = React.useState("init"),
    [record, setRecord] = React.useState({}),
    [value, callback] = SyncResponseParser_SyncResponseParser_f([]),
    [deletedPromptIDs, setDeletedPromptIDs] = useDeletedPromptIDs([]),
    [value2, callback7] = UserCharactersHook(null),
    [deletedCharacterIDs, setDeletedCharacterIDs] = useDeletedCharacterIDs([]),
    [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null),
    [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({}),
    [deletedPluginIDs, setDeletedPluginIDs] = useDeletedPluginIDs([]),
    [deletedMemoryIDs, setDeletedMemoryIDs] = useDeletedMemoryIDs([]),
    [value3, callback8] = InstalledPluginsHook(null),
    [value4, callback9] = UserMcpConnectionsHook(),
    { setUserMemories } = useUserMemories(EMPTY_MEMORIES),
    [memorySettings, setMemorySettings] = useMemorySettings(
      DEFAULT_MEMORY_SETTINGS,
    ),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    ref3 = React.useRef(false),
    { i18n } = useLingui(),
    ref4 = React.useRef({}),
    ref5 = React.useRef(null),
    [keyboardShortcuts, setKeyboardShortcuts] = useKeyboardShortcuts(
      ChatUtilities_keyboardShortcuts,
    ),
    [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId),
    [defaultSystemMessage, setDefaultSystemMessage] =
      useDefaultSystemMessage(defaultSystemPrompt),
    { setDefaultModelParameters } = DefaultModelParametersHook(),
    [streaming, setStreaming] = useStreaming(true),
    [automaticTitle, setAutomaticTitle] = useAutomaticTitle(true),
    [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true),
    [contextSummarySettings, setContextSummarySettings] =
      useContextSummarySettings({
        enabled: true,
        prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
      }),
    [finalizeResponseSettings, setFinalizeResponseSettings] =
      useFinalizeResponseSettings({
        prompt: FINALIZE_RESPONSES_PROMPT,
      }),
    [enhancedRendering, setEnhancedRendering] = useEnhancedRendering(true),
    [searchEngine, setSearchEngine] = useSearchEngine("google"),
    [userProfiles, setUserProfiles] = useUserProfiles([]),
    [stateUpdateHistory, setStateUpdateHistory] = useStateUpdateHistory({}),
    [customModels, setCustomModels] = useCustomModels([]),
    [latestSeenUpdate, setLatestSeenUpdate] = useLatestSeenUpdate(),
    [hiddenButtons, setHiddenButtons] = useHiddenButtons(
      defaultUnpinnedActions,
    ),
    [actionButtonsLabel, setActionButtonsLabel] = useActionButtonsLabel(true),
    [fontSize, setFontSize] = useFontSize("small"),
    [customSearchEngineID, setCustomSearchEngineID] =
      useCustomSearchEngineID(""),
    [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey(""),
    [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
    [pluginPresets, setPluginPresets] = usePluginPresets([]),
    [characterSettings, setCharacterSettings] = useCharacterSettings({}),
    [pinnedCharacterOrder, setPinnedCharacterOrder] =
      usePinnedCharacterOrder(null),
    [pinnedCharacterLayout, setPinnedCharacterLayout] =
      usePinnedCharacterLayout("list"),
    [promptSettings, setPromptSettings] = usePromptSettings({}),
    [userInstalledModelIDs, setUserInstalledModelIDs] =
      useUserInstalledModelIDs(suggestedModelIds),
    [extensionURLs, setExtensionURLs] = useExtensionURLs([]),
    [providerSettings, setProviderSettings] = useProviderSettings({}),
    [licenseKey, setLicenseKey] = useLicenseKey(""),
    [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage(false),
    [dismissedOnboarding, setDismissedOnboarding] =
      useDismissedOnboarding(false),
    [titleGenerationSettings, setTitleGenerationSettings] =
      useTitleGenerationSettings({
        prompt: chatTitlePrompt,
        model: "",
      }),
    [sideChatSettings, setSideChatSettings] = useSideChatSettings({
      model: "",
    }),
    [soundMode, setSoundMode] = useSoundMode(true),
    [reopenPreviousChat, setReopenPreviousChat] = useReopenPreviousChat(false),
    [autoArchiveOldChats, setAutoArchiveOldChats] = useAutoArchiveOldChats(""),
    [autoDeleteArchivedChats, setAutoDeleteArchivedChats] =
      useAutoDeleteArchivedChats(""),
    [customNumberMessagesToLoad, setCustomNumberMessagesToLoad] =
      useCustomNumberMessagesToLoad(DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD),
    [value5, callback10] = callback3(DEFAULT_QUEUE_DELAY_SECONDS),
    [sidebarColorHue, setSidebarColorHue] = useSidebarColorHue(
      DEFAULT_SIDEBAR_COLOR_HUE,
    ),
    [compactSidebarLine, setCompactSidebarLine] = useCompactSidebarLine(false),
    [sidebarWidth, setSidebarWidth] = useSidebarWidth(""),
    [contentWidth, setContentWidth] = useContentWidth(DEFAULT_CONTENT_WIDTH),
    [modelsSettings, setModelsSettings] = useModelsSettings({}),
    [dismissedNewModelIDs, setDismissedNewModelIDs] = useDismissedNewModelIDs(
      [],
    ),
    [modelPresets, setModelPresets] = useModelPresets([]),
    { exampleChats } = serverHostConfig || {},
    ref6 = React.useRef(new EventEmitter()),
    value6 = React.useMemo(
      () => ({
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
          updater: (value10) => {
            let { userProfiles: userProfiles2 } =
              migrateUserProfileAPIKeys(value10);
            setUserProfiles(userProfiles2);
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
          updater: (value10) =>
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              ...value10,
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
          updater: (value10) =>
            setModelsSettings((previousModelsSettings) => ({
              ...previousModelsSettings,
              ...value10,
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
          updater: (value10) =>
            setUserPluginSettings((previousUserPluginSettings) => ({
              ...previousUserPluginSettings,
              ...value10,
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
          updater: (value10) =>
            setCharacterSettings((previousCharacterSettings) => ({
              ...previousCharacterSettings,
              ...value10,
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
          updater: (value10) =>
            setPromptSettings((previousPromptSettings) => ({
              ...previousPromptSettings,
              ...value10,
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
          updater: (licenseKey2) => {
            licenseKey2 && setLicenseKey(licenseKey2);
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
          updater: callback10,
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
          updater: callback9,
          section: "pluginSettings",
          indexDBStorageKey: "TM_useUserMCPConnections",
        },
        memorySettings: {
          updater: setMemorySettings,
          section: "preferences",
          localStorageKey: "TM_useMemorySettings",
        },
      }),
      [
        setTitleGenerationSettings,
        setSideChatSettings,
        setFontSize,
        setHiddenButtons,
        setActionButtonsLabel,
        setUserProfiles,
        setStreaming,
        setAutomaticTitle,
        setSuggestKeywords,
        setContextSummarySettings,
        setFinalizeResponseSettings,
        setEnhancedRendering,
        setSearchEngine,
        setDefaultModel,
        setDefaultSystemMessage,
        setDefaultModelParameters,
        setKeyboardShortcuts,
        setCustomModels,
        setLatestSeenUpdate,
        setCustomSearchEngineID,
        setCustomSearchAPIKey,
        setUserPluginSettings,
        setCharacterSettings,
        setPinnedCharacterOrder,
        setPinnedCharacterLayout,
        setPromptSettings,
        setExtensionURLs,
        setProviderSettings,
        setLicenseKey,
        setSentFirstMessage,
        setDismissedOnboarding,
        setSoundMode,
        setReopenPreviousChat,
        setAutoArchiveOldChats,
        setAutoDeleteArchivedChats,
        setCustomNumberMessagesToLoad,
        callback10,
        setSidebarColorHue,
        setCompactSidebarLine,
        setSidebarWidth,
        setContentWidth,
        callback9,
        setPluginPresets,
        setMemorySettings,
        setModelsSettings,
        setUserInstalledModelIDs,
        setDismissedNewModelIDs,
        setModelPresets,
      ],
    ),
    callback11 = ({ key }) => {
      let value10 = key.split("TM_use")[1],
        amount = value10 ? value10[0].toLowerCase() + value10.slice(1) : "";
      if (ref4.current[amount]) {
        ref4.current[amount] = false;
        return;
      }
      if (value6[amount]) {
        if (ref2.current) {
          ref5.current = {
            ...(ref5.current || {}),
            [amount]: true,
          };
          return;
        }
        setStateUpdateHistory((previousStateUpdateHistory) => ({
          ...previousStateUpdateHistory,
          [amount]: new Date().toISOString(),
        }));
        callback12();
      }
    };
  (0, SyncResponseParserSection2.f)("local-storage", callback11);
  React.useEffect(() => {
    let helper2 = (value10) => {
      callback11({
        key: value10.detail.name,
      });
    };
    window.addEventListener("async-storage-updated", helper2);
    return () => {
      window.removeEventListener("async-storage-updated", helper2);
    };
  }, []);
  React.useEffect(
    () => () => {
      clearTimeout(ref.current);
    },
    [],
  );
  let callback12 = React.useCallback(
      ({ debounceMs = 3e3 } = {}) => {
        if (JsCookieJsCookie.get("typingmindcloud_token")) {
          ref.current && clearTimeout(ref.current);
          ref.current = setTimeout(() => {
            handleSyncQueueRefRerunRequestedRef({
              syncQueueRef: ref2,
              rerunRequestedRef: ref3,
              runSync: () => window.__SYNC_WITH_LATEST_VALUES(),
              onSettled: ({ rerunRequested }) => {
                if (ref5.current) {
                  setStateUpdateHistory((previousStateUpdateHistory) => {
                    let total = Object.keys(ref5.current).reduce(
                      (accumulator, item) => ({
                        ...accumulator,
                        [item]: new Date().toISOString(),
                      }),
                      previousStateUpdateHistory,
                    );
                    ref5.current = null;
                    return total;
                  });
                  callback12();
                  return;
                }
                rerunRequested && callback12();
              },
            }) ||
              console.debug(
                "Sync already in progress, will run again after it",
              );
          }, debounceMs || 3e3);
          setText3("scheduled");
        }
      },
      [setStateUpdateHistory],
    ),
    callback13 = React.useCallback(async () => {
      let value10,
        number = 0,
        number2 = 0,
        text4 = "";
      try {
        let folderList2 =
            tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [],
          items = [];
        await chatStorage.scanAllLocalBlobs(async (value11) => {
          items.push(value11);
        });
        let asyncPriorityQueue = new AsyncPriorityQueue({
            concurrency: 2,
          }),
          number3 = 1 / 0,
          flag2 = false;
        asyncPriorityQueue.on("error", (value11) => {
          console.error("upload queue error:", value11);
          captureException(value11);
        });
        items.forEach((item) => {
          asyncPriorityQueue.add(async () => {
            try {
              let localBlobID = item.localBlobID;
              if (
                "blob_source_draft" === item.source ||
                ("blob_source_skill" === item.source &&
                  item.plugin?.skill?.sync?.blobID)
              )
                return;
              let blob = await getBlob(localBlobID);
              if (!blob) return;
              let file = new File(
                [blob],
                item.metadata?.name || `file_${localBlobID}`,
                {
                  type: blob.type,
                },
              );
              if (!file.size)
                return void console.warn(
                  "Found empty file, skip upload",
                  item.metadata,
                );
              number += 1;
              let matches = file.size >= number3;
              if (flag2 || matches) return;
              let { blobURL, error, errorMessage, blobID } =
                await uploadChatFile({
                  file: file,
                });
              if (errorMessage) {
                "storage_limit_exceeded" === error
                  ? (number3 = Math.min(number3, file.size))
                  : "upload_rate_limited" === error && (flag2 = true);
                if (error) throw new value8(errorMessage);
                throw new value9("Unexpected upload error: " + errorMessage);
              }
              number2 += 1;
              if ("blob_source_chat" === item.source) {
                let id = item.chat.id || item.chat.chatID;
                await chatStorage.bulkUpdateChatFields({
                  [id]: (value11) => {
                    let result = {
                      ...value11,
                    };
                    if (
                      !recordBlobUploadOnChat({
                        chat: result,
                        localBlobID,
                        blobPath: item.path,
                        duplicateBlobPath: item.duplicatePath,
                        blobID,
                        blobURL,
                      })
                    )
                      throw new value8(
                        `Content not found for the blob source in plugin data, blobID: ${localBlobID}, chatID: ${id} `,
                      );
                    result.syncedAt = null;
                    return result;
                  },
                });
                "attachmentRegistry" === item.path[0] &&
                  ref6.current?.emit("syncChatAttachmentRegistryUpdated", id);
              } else if ("blob_source_agent" === item.source) {
                let agent = item.agent,
                  found = (agent.trainingFiles || []).find(
                    (item2) => item2.metadata?.localBlobID === localBlobID,
                  );
                if (!found)
                  throw new value8(
                    "Training file not found for the blob source: " +
                      localBlobID,
                  );
                found.metadata.localBlobID = void 0;
                found.sync = {
                  at: new Date(),
                  blobID,
                  url: blobURL,
                };
                agent.syncedAt = null;
                await chatStorage.bulkUpdateAgents({
                  [agent.id]: agent,
                });
              } else if ("blob_source_project" === item.source) {
                let found = folderList2.find(
                    (item2) => item2.id === item.project?.id,
                  ),
                  found2 = (found?.settings?.files || []).find(
                    (item2) => item2.metadata?.localBlobID === localBlobID,
                  );
                if (!found2)
                  throw new value8(
                    "File not found for the blob source: " + localBlobID,
                  );
                found2.metadata.localBlobID = void 0;
                found2.sync = {
                  at: new Date(),
                  blobID,
                  url: blobURL,
                };
                found.syncedAt = null;
                found.updatedAt = new Date();
                setFolderList(folderList2);
              } else if ("blob_source_skill" === item.source) {
                let uuid = item.plugin?.uuid,
                  skill = item.plugin?.skill;
                if (!uuid || !skill || skill.localBlobID !== localBlobID)
                  throw new value8(
                    `Skill resource bundle not found for blob: ${localBlobID}`,
                  );
                await chatStorage.bulkUpdateInstalledPlugins({
                  [uuid]: {
                    skill: {
                      ...skill,
                      sync: {
                        at: new Date(),
                        blobID,
                        url: blobURL,
                      },
                    },
                    syncedAt: null,
                  },
                });
              } else {
                captureException(
                  Error("Unhandled blob source during sync upload"),
                  {
                    extra: {
                      source: item.source,
                      localBlobID,
                      blobLocationDescription: item.blobLocationDescription,
                    },
                  },
                );
                throw new value8(
                  `Unsupported blob source "${item.source}" — blob was uploaded but not linked.`,
                );
              }
            } catch (error) {
              value10 = error;
              text4 = item.blobLocationDescription;
              if (!(error instanceof value8)) {
                console.error("upload blob error", error);
                captureException(error, {
                  extra: {
                    source: "upload-blob-error",
                  },
                });
              }
            }
          });
        });
        await asyncPriorityQueue.onIdle();
      } catch (error) {
        console.error("general upload blob error", error);
        value10 = error;
      }
      return {
        pending: number - number2,
        total: number,
        uploaded: number2,
        error: value10,
        blobLocationDescription: text4,
      };
    }, [setFolderList]),
    callback14 = React.useCallback(
      async (value10, { resync = false, lastSyncBySections } = {}) => {
        let value11,
          text4 = JsCookieJsCookie.get("typingmindcloud_token");
        if (!text4) return;
        try {
          value11 = (0, ToolboxSection4.f)(text4);
        } catch (error) {
          console.error("Failed to parse token", error);
          captureException(error, {
            extra: {
              source: "sync-decode-token",
              partsCount: text4.split(".").length,
            },
          });
          return;
        }
        setText3("started");
        ref6.current?.emit("syncStarted");
        let syncProgressReporter = createSyncProgressReporter({
            onProgress: (value12) =>
              ref6.current?.emit("syncProgress", value12),
          }),
          matches = 0 === new Date(value10).getTime(),
          options = {
            ...defaultExportSelections,
            ...syncSettingsEnabledMap,
          };
        try {
          let options2, text5;
          setFlag(true);
          setState("");
          let value12 = null,
            exceedsStorageAllowanceResult = exceedsStorageAllowance(
              syncStats || {},
            );
          options.attachments &&
            !exceedsStorageAllowanceResult &&
            (value12 = await callback13());
          try {
            options2 = await buildSyncChangeSet({
              resync,
              settingsEnabledMap: options,
              lastSyncAt: value10,
              userSettings: value6,
              lastSyncBySections,
              checkIsExampleChat: (value13) =>
                (exampleChats?.length ? exampleChats : ExampleChatData.chats)
                  .map((item) => item.chatID)
                  .includes(value13),
              skipAPIKeys:
                serverHostConfig?.managed &&
                !serverHostConfig?.allowGuests &&
                !serverHostConfig?.allowUserAPIKey,
              skipChatUploads: exceedsStorageAllowanceResult,
            });
          } catch (error) {
            console.error("fail to get sync data", error);
            captureException(error, {
              extra: {
                source: "sync-get-dataerror",
              },
            });
            setState(
              CoreI18n._({
                id: "rl6b8I",
              }),
            );
            setText3("error");
            return;
          }
          resync && (await callback2());
          let handleChatsEpochResult = await handleChatsEpoch({
            chats: options2.chats || [],
            epoch: syncStats?.apis?.chatPatch,
            resync,
          });
          options2.chats &&
            (options2 = {
              ...options2,
              ...handleChatsEpochResult.requestFields,
            });
          options2.supportsUploadAck = true;
          options2.supportsSubscriptionsEndpoint = true;
          matches && (options2.includeChatsToDownload = true);
          setRecord((previousRecord) => ({
            unsyncedChats: previousRecord.unsyncedChats,
            pendingChangesCount: options2.changesCount,
            blobUploadStatus: value12,
          }));
          let maxSyncPayloadSize = serverHostConfig?.maxSyncPayloadSize || 4e6,
            gzipUpload =
              syncStats?.apis?.gzipUpload && "u" > typeof CompressionStream,
            gzipSyncBuffer =
              syncStats?.apis?.gzipSyncBuffer && "u" > typeof CompressionStream,
            callback15 = (value13) =>
              new Response(
                new Blob([value13])
                  .stream()
                  .pipeThrough(new CompressionStream("gzip")),
              ).blob(),
            callback16 = async (value13) =>
              gzipUpload ? callback15(value13) : value13;
          async function callback17() {
            let json = JSON.stringify({
                chats: options2.chats,
                folders: options2.folders,
                userPrompts: options2.userPrompts,
                userCharacters: options2.userCharacters,
                plugins: options2.plugins,
                userMemories: options2.userMemories,
              }),
              value13 = gzipSyncBuffer
                ? new File([await callback15(json)], "buffer-data.json.gz", {
                    type: "application/gzip",
                  })
                : new File([json], "buffer-data.json", {
                    type: "application/json",
                  }),
              { blobKey, error, errorMessage } = await uploadChatFile({
                file: value13,
                saveToUser: false,
                temporary: true,
              });
            if (errorMessage)
              if (error) throw new value8(errorMessage);
              else throw new value9("Unexpected error: " + errorMessage);
            return "BLOB_BUFFER/" + blobKey;
          }
          let callback16Result = await callback16(
            JSON.stringify({
              allData: options2,
              lastSyncAt: value10,
            }),
          );
          text5 = callback16Result;
          if (
            ("string" == typeof text5 ? text5.length : text5.size) >
            maxSyncPayloadSize
          ) {
            if (options2.chatPatches?.length) {
              var value14;
              let value13;
              value13 = (value14 = handleChatsEpochResult).uploads.map(
                (upload) => ({
                  ...upload,
                  patch: null,
                  messageHashes: void 0,
                  baseUploadsSinceFull: 0,
                }),
              );
              handleChatsEpochResult = {
                ...value14,
                uploads: value13,
                requestFields: handleUploadsPatchesEnabled({
                  uploads: value13,
                  patchesEnabled: value14.patchesEnabled,
                }),
              };
              options2 = {
                ...options2,
                ...handleChatsEpochResult.requestFields,
              };
              callback16Result = await callback16(
                JSON.stringify({
                  allData: options2,
                  lastSyncAt: value10,
                }),
              );
            }
            try {
              let callback17Result = await callback17();
              callback16Result = await callback16(
                JSON.stringify({
                  allData: {
                    ...options2,
                    chats: [],
                    folders: [],
                    userPrompts: [],
                    userCharacters: [],
                    plugins: [],
                    userMemories: [],
                  },
                  syncBufferID: callback17Result,
                  lastSyncAt: value10,
                }),
              );
            } catch (error) {
              if (error instanceof value8) {
                setState(error.message);
                setText3("error");
                setSyncInitiatedOnDevice(true);
                setFlag(false);
                return;
              }
              console.error("failed to send buffer", error);
              captureException(error, {
                extra: {
                  source: "sync-send-buffer",
                  userID: value11?.user?.id,
                },
              });
            }
          }
          let handlePathInit2Result = await handlePathInit2({
            path: "/api/sync-v2/sync",
            init: {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization:
                  "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
                ...(gzipUpload
                  ? {
                      [SYNC_CONTENT_ENCODING_HEADER]: "gzip",
                      "Content-Encoding": "gzip",
                    }
                  : {}),
              },
              body: callback16Result,
            },
          });
          if (handlePathInit2Result.status >= 400) {
            let value13;
            if (503 === handlePathInit2Result.status) {
              setState(
                "Sorry, cloud sync is temporarily disabled. We will resume cloud sync service as soon as possible. Sorry for the inconvenience.",
              );
              setText3("error");
              setSyncInitiatedOnDevice(true);
              setFlag(false);
              return;
            }
            try {
              value13 = await handlePathInit2Result.clone().json();
            } catch (error) {
              try {
                let text6 = await handlePathInit2Result.clone().text();
                console.error("failed to parse json, text=", text6);
                captureException(Error("Sync Response Error"), {
                  extra: {
                    source: "sync-error-response",
                    responseText: text6,
                    userID: value11?.user?.id,
                  },
                });
              } catch (error2) {
                console.error("failed to parse response as text", error2);
              }
            }
            if (value13?.code === "session_revoked_delete_all_data") {
              JsCookieJsCookie.remove("org_token");
              JsCookieJsCookie.remove("typingmindcloud_token");
              window.localStorage.clear();
              await clearAllStorageEntries();
              window.alert("Your session has expired. Please log in again.");
              window.location.reload();
              return;
            }
            413 === handlePathInit2Result.status ||
            value13?.error === "sync_payload_too_large"
              ? setState(i18n._(messageZ8x6z3))
              : setState(value13?.userMessage || i18n._(messageHzceqz));
            setText3("error");
            setSyncInitiatedOnDevice(true);
            setFlag(false);
            value13?.syncStats &&
              setSyncStats({
                ...value13.syncStats,
                lastSyncAt: syncStats?.lastSyncAt,
                lastSyncBySections: syncStats?.lastSyncBySections,
              });
            return;
          }
          if (!handlePathInit2Result.ok) {
            setState(i18n._(messageHzceqz));
            setText3("error");
            setSyncInitiatedOnDevice(true);
            setFlag(false);
            return;
          }
          let syncResponse = await parseSyncResponse(handlePathInit2Result, {
            onItem: syncProgressReporter.onItemReceived,
          });
          if (!syncResponse.lastSyncAt) {
            console.error(
              "lastSyncAt is missing, probably due to interupted request",
              syncResponse,
            );
            setState("Sync request is interrupted, please try again.");
            setText3("error");
            setSyncInitiatedOnDevice(true);
            setFlag(false);
            return;
          }
          for (let [value13, value15, callback18] of [
            ["deletedChatIDs", "TM_useDeletedChatIDs", setDeletedChatIDs],
            ["deletedFolderIDs", "TM_useDeletedFolderIDs", setDeletedFolderIDs],
            ["deletedPromptIDs", "TM_useDeletedPromptIDs", setDeletedPromptIDs],
            [
              "deletedCharacterIDs",
              "TM_useDeletedCharacterIDs",
              setDeletedCharacterIDs,
            ],
            ["deletedPluginIDs", "TM_useDeletedPluginIDs", setDeletedPluginIDs],
            ["deletedMemoryIDs", "TM_useDeletedMemoryIDs", setDeletedMemoryIDs],
          ]) {
            let list = options2[value13];
            list?.length &&
              callback18(() =>
                Lodash.default.difference(
                  tryParseJson(getLocalStorage().getItem(value15)) || [],
                  list,
                ),
              );
          }
          let {
              updatedFolders,
              updatedPrompts,
              updatedChats,
              updatedCharacters,
              updatedPlugins,
              updatedMemories,
              processedChatIDs,
              newToken,
              updatedUserSettings,
              updatedHistory,
              checksumMatched,
              checksumServerDiff,
            } = syncResponse,
            el = new Map([
              ...[
                ...(options2.failedChatIDs || []),
                ...(syncResponse.failedChatIDs || []),
              ].map((item) => [item, "save_failed"]),
              ...[
                ...(options2.ignoredChatIDs || []),
                ...(syncResponse.ignoredChatIDs || []),
              ].map((item) => [item, "too_large"]),
            ]),
            map = new Map(
              (updatedChats || []).map((item) => [
                item.data?.chatID || item.data?.id,
                item,
              ]),
            ),
            set = new Set(processedChatIDs || []),
            set2 = new Set(syncResponse.retryChatIDs || []),
            items = [],
            mapped = handleChatsEpochResult.uploads.map(
              (upload) => upload.chat,
            ),
            set3 = new Set(
              getUnackedPatchChatIds({
                chatUploads: handleChatsEpochResult,
                ackedChatIDs: set,
                retryChatIDs: set2,
              }),
            );
          for (let item of mapped) {
            let chatID = item.chatID || item.id,
              value13 = map.get(chatID);
            if (!(value13?.deletedAt || set.has(chatID) || set3.has(chatID))) {
              items.push(chatID);
              el.has(chatID) ||
                set2.has(chatID) ||
                el.set(chatID, "save_failed");
            }
          }
          for (let [value13, value15] of map)
            value15.deletedAt && el.delete(value13);
          let set4 = new Set([...el.keys(), ...set2, ...set3]);
          if (items.length) {
            console.warn(
              "Some chats were not processed by the server during sync.",
              items,
            );
            metrics.count("unprocessed_chats_sync", items.length);
          }
          newToken &&
            JsCookieJsCookie.set("typingmindcloud_token", newToken, {
              expires: 180,
              sameSite: "lax",
              secure: true,
            });
          syncProgressReporter.onSavingStarted({
            chatsCount: updatedChats?.length || 0,
          });
          await handleEpochUpdatedChats({
            epoch: syncResponse.apis?.chatPatch,
            updatedChats,
          });
          if (updatedChats && updatedChats.length) {
            let callback18,
              mapped2 = updatedChats.map((updatedChat) => ({
                ...updatedChat.data,
                deletedAt: updatedChat.deletedAt,
              }));
            await Promise.all(
              ((callback18 = async (value13) => {
                let text6 = "CHAT_" + value13.chatID;
                if (value13.deletedAt)
                  return void (await getAppStorage().del(text6));
                if (set4.has(value13.chatID || value13.id)) return;
                let value15 = await getAppStorage().get(text6);
                if (!value15)
                  return void (await getAppStorage().set(text6, value13));
                let matches2 = null === value15.syncedAt;
                if (matches2) {
                  void 0 === value15.folderID &&
                    void 0 !== value13.folderID &&
                    (value15.folderID = value13.folderID);
                  value13.tokenUsage = roundTokenUsage(value13.tokenUsage);
                  value15.tokenUsage = roundTokenUsage(value15.tokenUsage);
                }
                let value16 = (({ remoteChat, localChat }) => {
                    let matches3 = null === localChat.syncedAt,
                      value17 = matches3 ? localChat : remoteChat,
                      value18 = matches3 ? remoteChat : localChat,
                      result = {
                        ...value17,
                      };
                    if (!matches3) {
                      let { resolvedMessages } =
                        handleRemoteMessagesLocalMessages({
                          remoteMessages: remoteChat.messages || [],
                          localMessages: localChat.messages || [],
                          deletedMessageUUIDs:
                            remoteChat.syncMetadata?.deletedMessageUUIDs || [],
                          deletedResponseIDs:
                            remoteChat.syncMetadata?.deletedResponseIDs || [],
                        });
                      result.messages = resolvedMessages;
                    }
                    let set5 = new Set([
                      ...(value17.syncMetadata?.deletedAttachmentIDs || []),
                      ...(value18.syncMetadata?.deletedAttachmentIDs || []),
                    ]);
                    if (
                      value17.attachmentRegistry ||
                      value18.attachmentRegistry
                    ) {
                      let options3 = {
                        ...value18.attachmentRegistry,
                      };
                      for (let [value19, value20] of Object.entries(
                        value17.attachmentRegistry || {},
                      ))
                        (!options3[value19]?.sync || value20.sync) &&
                          (options3[value19] = value20);
                      for (let item of set5) delete options3[item];
                      result.attachmentRegistry = options3;
                    }
                    set5.size &&
                      (result.syncMetadata = {
                        ...value17.syncMetadata,
                        deletedAttachmentIDs: [...set5].slice(-100),
                      });
                    return result;
                  })({
                    remoteChat: value13,
                    localChat: value15,
                  }),
                  { equal } = callback5(value13, value16);
                equal || callback6(value13, value16).catch(console.error);
                await getAppStorage().set(text6, {
                  ...value16,
                  syncedAt: equal ? value13.syncedAt : null,
                });
                matches2 || ref6.current?.emit("syncChatUpdated", value13.id);
              }),
              mapped2.map((item) =>
                withChatLock(item.chatID, () => callback18(item)),
              )).map((item) => item.then(syncProgressReporter.onChatSaved)),
            );
          }
          let filtered = mapped.filter(
            (item) =>
              set.has(item.chatID || item.id) &&
              !set4.has(item.chatID || item.id) &&
              !map.has(item.chatID || item.id),
          );
          filtered.length &&
            (await chatStorage.bulkUpdateChatFields(
              Object.fromEntries(
                filtered.map((item) => [
                  item.chatID || item.id,
                  (value13) => {
                    let { equal } = callback5(item, value13);
                    return equal
                      ? {
                          syncedAt: syncResponse.lastSyncAt,
                        }
                      : {
                          syncedAt: null,
                        };
                  },
                ]),
              ),
            ));
          let { droppedBasesDeleted } = await handleChatUploadsAckedChatIDs({
            chatUploads: handleChatsEpochResult,
            ackedChatIDs: set,
            retryChatIDs: set2,
            resync,
          });
          if (updatedFolders && updatedFolders.length) {
            let items2 =
                tryParseJson(getLocalStorage().getItem("TM_useFolderList")) ||
                [],
              items3 = [
                ...updatedFolders.map((updatedFolder) => ({
                  ...updatedFolder.data,
                  deletedAt: updatedFolder.deletedAt,
                })),
                ...items2,
              ],
              tryParseJsonResult =
                tryParseJson(
                  getLocalStorage().getItem("TM_useDeletedFolderIDs"),
                ) || [],
              mapped2 = items3
                .filter(
                  (item, index, list) =>
                    index === list.findIndex((item2) => item2.id === item.id),
                )
                .filter((item) => !item.deletedAt)
                .filter((item) => -1 === tryParseJsonResult.indexOf(item.id))
                .map((item) => ({
                  ...item,
                  chatIDs: void 0,
                }));
            mapped2.sort((left, right) => left.order - right.order);
            setFolderList(mapped2);
          }
          updatedPrompts &&
            updatedPrompts.length &&
            (await callback((items2) =>
              [
                ...updatedPrompts.map((updatedPrompt) => ({
                  ...updatedPrompt.data,
                  deletedAt: updatedPrompt.deletedAt,
                })),
                ...items2,
              ]
                .filter(
                  (item, index, list) =>
                    index === list.findIndex((item2) => item2.id === item.id),
                )
                .filter((item) => !item.deletedAt)
                .filter((item) => -1 === deletedPromptIDs.indexOf(item.id)),
            ));
          updatedCharacters &&
            updatedCharacters.length &&
            (await callback7((items2) =>
              [
                ...updatedCharacters.map((updatedCharacter) => ({
                  ...updatedCharacter.data,
                  deletedAt: updatedCharacter.deletedAt,
                })),
                ...items2,
              ]
                .filter(
                  (item, index, list) =>
                    index === list.findIndex((item2) => item2.id === item.id),
                )
                .filter((item) => !item.deletedAt)
                .filter((item) => -1 === deletedCharacterIDs.indexOf(item.id)),
            ));
          updatedPlugins &&
            updatedPlugins.length &&
            (await callback8((items2) =>
              [
                ...updatedPlugins.map((updatedPlugin) => ({
                  ...updatedPlugin.data,
                  deletedAt: updatedPlugin.deletedAt,
                })),
                ...items2,
              ]
                .filter(
                  (item, index, list) =>
                    index ===
                    list.findIndex((item2) => item2.uuid === item.uuid),
                )
                .filter((item) => !item.deletedAt)
                .filter((item) => -1 === deletedPluginIDs.indexOf(item.uuid)),
            ));
          updatedMemories &&
            updatedMemories.length &&
            (await setUserMemories((previousUserMemories) => {
              let items2 = Array.isArray(previousUserMemories)
                ? previousUserMemories
                : [];
              return [
                ...updatedMemories.map((updatedMemory) => ({
                  ...updatedMemory.data,
                  deletedAt: updatedMemory.deletedAt,
                })),
                ...items2,
              ]
                .filter(
                  (item, index, list) =>
                    index === list.findIndex((item2) => item2.id === item.id),
                )
                .filter((item) => !item.deletedAt)
                .filter((item) => -1 === deletedMemoryIDs.indexOf(item.id));
            }));
          if (updatedUserSettings) {
            let callback18 = ({ providerID, updates }) => {
                setProviderSettings((previousProviderSettings = {}) => ({
                  ...previousProviderSettings,
                  [providerID]: {
                    ...(previousProviderSettings?.[providerID] || {}),
                    ...updates,
                  },
                }));
              },
              options3 = {
                temperature: (value13) => {
                  ref4.current.defaultModelParameters = true;
                  setDefaultModelParameters(
                    (previousDefaultModelParameters) => ({
                      ...previousDefaultModelParameters,
                      temperature: value13,
                    }),
                  );
                },
                presencePenalty: (value13) => {
                  ref4.current.defaultModelParameters = true;
                  setDefaultModelParameters(
                    (previousDefaultModelParameters) => ({
                      ...previousDefaultModelParameters,
                      presencePenalty: value13,
                    }),
                  );
                },
                frequencyPenalty: (value13) => {
                  ref4.current.defaultModelParameters = true;
                  setDefaultModelParameters(
                    (previousDefaultModelParameters) => ({
                      ...previousDefaultModelParameters,
                      frequencyPenalty: value13,
                    }),
                  );
                },
                topP: (value13) => {
                  ref4.current.defaultModelParameters = true;
                  setDefaultModelParameters(
                    (previousDefaultModelParameters) => ({
                      ...previousDefaultModelParameters,
                      topP: value13,
                    }),
                  );
                },
                topK: (value13) => {
                  ref4.current.defaultModelParameters = true;
                  setDefaultModelParameters(
                    (previousDefaultModelParameters) => ({
                      ...previousDefaultModelParameters,
                      topK: value13,
                    }),
                  );
                },
                maxTokens: (value13) => {
                  ref4.current.defaultModelParameters = true;
                  setDefaultModelParameters(
                    (previousDefaultModelParameters) => ({
                      ...previousDefaultModelParameters,
                      maxTokens: value13,
                    }),
                  );
                },
                safetySettings: (value13) => {
                  ref4.current.defaultModelParameters = true;
                  setDefaultModelParameters(
                    (previousDefaultModelParameters) => ({
                      ...previousDefaultModelParameters,
                      safetySettings: value13,
                    }),
                  );
                },
                promptCachingEnabled: (value13) => {
                  ref4.current.defaultModelParameters = true;
                  setDefaultModelParameters(
                    (previousDefaultModelParameters) => ({
                      ...previousDefaultModelParameters,
                      promptCachingEnabled: value13,
                    }),
                  );
                },
                reasoningEffort: (value13) => {
                  ref4.current.defaultModelParameters = true;
                  setDefaultModelParameters(
                    (previousDefaultModelParameters) => ({
                      ...previousDefaultModelParameters,
                      reasoningEffort: value13,
                    }),
                  );
                },
                contextLimit: (value13) => {
                  ref4.current.defaultModelParameters = true;
                  setDefaultModelParameters(
                    (previousDefaultModelParameters) => ({
                      ...previousDefaultModelParameters,
                      contextLimit: value13,
                    }),
                  );
                },
                openAIAPIKey: (value13) => {
                  ref4.current.providerSettings = true;
                  callback18({
                    providerID: "openai",
                    updates: {
                      apiKey: value13,
                    },
                  });
                },
                openAIOrgID: (value13) => {
                  ref4.current.providerSettings = true;
                  callback18({
                    providerID: "openai",
                    updates: {
                      openAIOrgID: value13,
                    },
                  });
                },
                currentCompletionEndpoint: (value13) => {
                  ref4.current.providerSettings = true;
                  callback18({
                    providerID: "openai",
                    updates: {
                      endpoint: value13,
                    },
                  });
                },
                anthropicAPIKey: (value13) => {
                  ref4.current.providerSettings = true;
                  callback18({
                    providerID: "anthropic",
                    updates: {
                      apiKey: value13,
                    },
                  });
                },
                currentAnthropicEndpoint: (value13) => {
                  ref4.current.providerSettings = true;
                  callback18({
                    providerID: "anthropic",
                    updates: {
                      endpoint: value13,
                    },
                  });
                },
                geminiAPIKey: (value13) => {
                  ref4.current.providerSettings = true;
                  callback18({
                    providerID: "google",
                    updates: {
                      apiKey: value13,
                    },
                  });
                },
                modelIDsOrder: (value13) => {
                  if (Array.isArray(value13)) {
                    ref4.current.userInstalledModelIDs = true;
                    setUserInstalledModelIDs((previousUserInstalledModelIDs) =>
                      [...previousUserInstalledModelIDs].sort(
                        (left, right) =>
                          (value13.indexOf(left) + 1 || 1e4) -
                          (value13.indexOf(right) + 1 || 1e4),
                      ),
                    );
                  }
                },
                hiddenModelIDs: (value13) => {
                  if (Array.isArray(value13)) {
                    ref4.current.userInstalledModelIDs = true;
                    setUserInstalledModelIDs(
                      (previousUserInstalledModelIDs) => {
                        let set5 = new Set(previousUserInstalledModelIDs);
                        value13.forEach((item) => set5.delete(item));
                        return Array.from(set5);
                      },
                    );
                  }
                },
              };
            Object.keys(updatedUserSettings).forEach((item) => {
              let updater =
                value6[item]?.updater ||
                options3[item] ||
                function () {
                  console.error(
                    "Updater for this setting not found",
                    item,
                    updatedUserSettings,
                  );
                };
              options3[item] && metrics.count("legacy_sync_updater_" + item, 1);
              if (options[value6[item]?.section]) {
                ref4.current[item] = true;
                updater(updatedUserSettings[item]);
              }
            });
            setStateUpdateHistory((previousStateUpdateHistory) => {
              let result = {
                ...previousStateUpdateHistory,
              };
              Object.keys(updatedUserSettings).forEach((item) => {
                result[item] = updatedHistory[item];
              });
              return result;
            });
          }
          let array = Array.from(el, ([value13, value15]) => ({
            chatID: value13,
            reason: value15,
          }));
          resync &&
            set4.size &&
            (await chatStorage.bulkUpdateChatFields(
              Object.fromEntries(
                Array.from(set4, (item) => [
                  item,
                  {
                    syncedAt: null,
                  },
                ]),
              ),
            ));
          setRecord((previousRecord) => ({
            unsyncedChats: Lodash.default.isEqual(
              previousRecord.unsyncedChats,
              array,
            )
              ? previousRecord.unsyncedChats
              : array,
            blobUploadStatus: value12,
          }));
          setSyncStats({
            lastSyncAt: syncResponse.lastSyncAt,
            totalUsageBytes: syncResponse.totalUsageBytes,
            totalKBUsageBytes: syncResponse.totalKBUsageBytes,
            limitUsageBytes: syncResponse.limitUsageBytes,
            isPaid: syncResponse.isPaid,
            apis: syncResponse.apis,
            storageBreakdown: syncResponse.storageBreakdown,
            lastSyncBySections: SYNC_SECTIONS.reduce(
              (accumulator, item) => ({
                ...accumulator,
                [item]: options[item]
                  ? syncStats?.lastSyncAt
                  : syncStats?.lastSyncBySections
                    ? syncStats?.lastSyncBySections[item]
                    : null,
              }),
              {},
            ),
          });
          syncProgressReporter.onFinished();
          setText3("ready");
          setSyncInitiatedOnDevice(true);
          let isMissing =
              exceedsStorageAllowanceResult &&
              !exceedsStorageAllowance(syncResponse),
            matches4 = set3.size > 0 && droppedBasesDeleted;
          (isMissing || matches4) && callback12();
          let isMissing2 = !!updatedChats?.length || filtered.length > 0;
          setTimeout(() => {
            ref6.current?.emit("syncCompleted", {
              chatsChanged: isMissing2,
            });
          }, 100);
          let amount =
            (updatedFolders?.length || 0) +
            (updatedPrompts?.length || 0) +
            (updatedChats?.length || 0) +
            (updatedCharacters?.length || 0) +
            (updatedPlugins?.length || 0) +
            (updatedMemories?.length || 0);
          if (
            0 === amount &&
            0 === options2.changesCount &&
            false === checksumMatched &&
            checksumServerDiff
          ) {
            console.debug(
              "Inconsistent server/client data detected!",
              checksumServerDiff,
            );
            let matchingResourceIds = await collectMatchingResourceIds(
              checksumServerDiff.missing,
            );
            for (let item of (console.debug(
              "server missing items",
              matchingResourceIds,
            ),
            matchingResourceIds))
              "chat" === item.type
                ? await chatStorage.bulkUpdateChatFields({
                    [item.id]: {
                      syncedAt: null,
                    },
                  })
                : "folder" === item.type
                  ? setFolderList((previousFolderList) =>
                      previousFolderList.map((item2) =>
                        item2.id === item.id
                          ? {
                              ...item2,
                              syncedAt: null,
                            }
                          : item2,
                      ),
                    )
                  : "prompt" === item.type
                    ? await callback((items2) =>
                        items2.map((item2) =>
                          item2.id === item.id
                            ? {
                                ...item2,
                                syncedAt: null,
                              }
                            : item2,
                        ),
                      )
                    : "character" === item.type
                      ? await callback7((items2) =>
                          items2.map((item2) =>
                            item2.id === item.id
                              ? {
                                  ...item2,
                                  syncedAt: null,
                                }
                              : item2,
                          ),
                        )
                      : "plugin" === item.type
                        ? await callback8((items2) =>
                            items2.map((item2) =>
                              item2.uuid === item.id
                                ? {
                                    ...item2,
                                    syncedAt: null,
                                  }
                                : item2,
                            ),
                          )
                        : "memory" === item.type &&
                          (await setUserMemories((previousUserMemories) =>
                            (Array.isArray(previousUserMemories)
                              ? previousUserMemories
                              : []
                            ).map((item2) =>
                              item2.id === item.id
                                ? {
                                    ...item2,
                                    syncedAt: null,
                                  }
                                : item2,
                            ),
                          ));
          }
        } catch (error) {
          if (error instanceof value8) {
            setState(error.message);
            setText3("error");
            setSyncInitiatedOnDevice(true);
            setFlag(false);
            return;
          }
          console.error("sync error", error);
          captureException(error, {
            extra: {
              source: "sync-error",
              userID: value11?.user?.id,
            },
          });
          setState(
            CoreI18n._({
              id: "cNnfG2",
            }),
          );
          setText3("error");
        }
        setFlag(false);
      },
      [
        setSyncStats,
        setFolderList,
        setDeletedFolderIDs,
        setDeletedChatIDs,
        callback8,
        setDeletedPluginIDs,
        setDeletedMemoryIDs,
        callback7,
        callback,
        serverHostConfig,
        setState,
        setText3,
        setRecord,
        setSyncInitiatedOnDevice,
        setFlag,
        setDeletedCharacterIDs,
        setDeletedPromptIDs,
        setStateUpdateHistory,
        setUserMemories,
        value6,
        deletedPluginIDs,
        deletedMemoryIDs,
        deletedCharacterIDs,
        deletedPromptIDs,
        i18n,
        exampleChats,
        syncStats,
        syncSettingsEnabledMap,
        callback13,
        setDefaultModelParameters,
        setUserInstalledModelIDs,
        setProviderSettings,
        callback12,
      ],
    ),
    value21 = React.useCallback(
      () =>
        handleSyncQueueRefRerunRequestedRef({
          syncQueueRef: ref2,
          rerunRequestedRef: ref3,
          runSync: () =>
            callback14(new Date(0), {
              resync: true,
            }),
          onSettled: ({ rerunRequested }) => {
            console.debug("Resync finished");
            rerunRequested && callback12();
          },
          startEvenIfRunning: true,
        }),
      [callback14, callback12],
    ),
    value22 = React.useCallback(
      () =>
        callback14(syncStats?.lastSyncAt || new Date(0), {
          lastSyncBySections: syncStats?.lastSyncBySections,
        }),
      [syncStats, callback14],
    ),
    value23 = React.useCallback(async () => {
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
      callback10(DEFAULT_QUEUE_DELAY_SECONDS);
      setSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
      setCompactSidebarLine(false);
      setSidebarWidth("");
      setContentWidth(DEFAULT_CONTENT_WIDTH);
      callback9([]);
      setDefaultModelParameters(defaultModelParameters);
    }, [
      setFontSize,
      setHiddenButtons,
      setActionButtonsLabel,
      setUserProfiles,
      setStreaming,
      setAutomaticTitle,
      setTitleGenerationSettings,
      setSideChatSettings,
      setSuggestKeywords,
      setContextSummarySettings,
      setFinalizeResponseSettings,
      setMemorySettings,
      setUserMemories,
      setDeletedMemoryIDs,
      setSearchEngine,
      setDefaultModel,
      setDefaultSystemMessage,
      setDefaultModelParameters,
      setUserInstalledModelIDs,
      setModelsSettings,
      setDismissedNewModelIDs,
      setModelPresets,
      setKeyboardShortcuts,
      setCustomModels,
      setLatestSeenUpdate,
      setCustomSearchEngineID,
      setCustomSearchAPIKey,
      setUserPluginSettings,
      setCharacterSettings,
      setPinnedCharacterOrder,
      setPinnedCharacterLayout,
      setPromptSettings,
      setExtensionURLs,
      setProviderSettings,
      setLicenseKey,
      setSentFirstMessage,
      setDismissedOnboarding,
      setSoundMode,
      setReopenPreviousChat,
      setAutoArchiveOldChats,
      setAutoDeleteArchivedChats,
      setCustomNumberMessagesToLoad,
      callback10,
      setSidebarColorHue,
      setCompactSidebarLine,
      setSidebarWidth,
      setContentWidth,
      callback9,
    ]);
  React.useEffect(() => {
    window.__SYNC_WITH_LATEST_VALUES = value22;
  }, [value22]);
  let value24 = React.useMemo(
    () => ({
      syncLoading: flag,
      syncError: state,
      syncStats,
      setSyncStats,
      sync: value22,
      reSyncEverything: value21,
      scheduleSync: callback12,
      syncStatus: text3,
      syncDetails: record,
      lastVerifiedToken,
      syncEventRef: ref6,
      resetUserSettings: value23,
    }),
    [
      flag,
      state,
      syncStats,
      setSyncStats,
      value22,
      value21,
      callback12,
      text3,
      record,
      lastVerifiedToken,
      ref6,
      value23,
    ],
  );
  return <value7.Provider value={value24}>{children}</value7.Provider>;
}
const useSession = () => React.useContext(value7);
export { ChatStorageSection5 };
export { useUserMemories };
export { SessionProvider, useSession };
