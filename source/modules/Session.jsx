import "react/jsx-runtime";
import { EventEmitter } from "./state/EventEmitterAdapter.jsx";
import { AsyncPriorityQueue } from "./state/AsyncPriorityQueue.jsx";
import { getBlob } from "./ChatStorage.jsx";
import { chatStorage, withChatLock } from "./ChatStorage.jsx";
import { ToolboxSection4 as ToolboxSection4Import } from "./Toolbox.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import * as Lodash from "lodash";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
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
let B = "TM_useUserMemories";
let F = "update-user-memories";
let x = createSerialQueue();
let useUserMemories = (e = EMPTY_MEMORIES) => {
  let [t, s] = React.useState(e),
    [r, a] = React.useState(false);
  React.useEffect(() => {
    let e = () =>
      x(async () => {
        let e = await getAppStorage().get(B);
        s(Array.isArray(e) ? e : EMPTY_MEMORIES);
        a(true);
      });
    e();
    window.addEventListener(F, e);
    return () => {
      window.removeEventListener(F, e);
    };
  }, []);
  let n = React.useCallback(
      (e) =>
        x(async () => {
          let t = await getAppStorage().get(B),
            r = Array.isArray(t) ? t : EMPTY_MEMORIES,
            a = "function" == typeof e ? e(r) : e;
          s(a);
          await getAppStorage().set(B, a);
          window.dispatchEvent(new Event(F));
        }),
      [],
    ),
    o = React.useCallback(
      () =>
        x(async () => {
          let e = await getAppStorage().get(B);
          return Array.isArray(e) ? e : EMPTY_MEMORIES;
        }),
      [],
    ),
    l = React.useCallback(
      ({ entity, entityID }) => {
        let r = Array.isArray(t) ? t : EMPTY_MEMORIES;
        return filterMemoriesByScopes({
          store: r,
          scopes: [
            {
              scope: entity,
              entityID,
            },
          ],
        }).sort((e, t) => new Date(t.updatedAt) - new Date(e.updatedAt));
      },
      [t],
    );
  return {
    userMemories: t,
    setUserMemories: n,
    loaded: r,
    getLatestUserMemories: o,
    getMemoriesByEntity: l,
  };
};
ObjectSizeofImport;
import { handleSyncQueueRefRerunRequestedRef } from "./SessionParts/handleSyncQueueRefRerunRequestedRef.jsx";
var ChatStorageSection5 = ChatStorageSection5Import;
let getChatId = (e) => e.chatID || e.id;
let handleUploadsPatchesEnabled = ({ uploads, patchesEnabled }) =>
  patchesEnabled
    ? {
        chats: uploads.filter((e) => !e.patch).map((e) => e.chat),
        chatPatches: uploads.filter((e) => e.patch).map((e) => e.patch),
        chatRevisions: Object.fromEntries(
          uploads.filter((e) => !e.patch).map((e) => [e.chatID, e.revision]),
        ),
      }
    : {
        chats: uploads.map((e) => e.chat),
      };
import { handleChatsEpoch } from "./SessionParts/handleChatsEpoch.jsx";
let getUnackedPatchChatIds = ({ chatUploads, ackedChatIDs, retryChatIDs }) =>
  chatUploads.uploads
    .filter(
      (e) =>
        e.patch && !ackedChatIDs.has(e.chatID) && !retryChatIDs.has(e.chatID),
    )
    .map((e) => e.chatID);
import { handleChatUploadsAckedChatIDs } from "./SessionParts/handleChatUploadsAckedChatIDs.jsx";
import { handleEpochUpdatedChats } from "./SessionParts/handleEpochUpdatedChats.jsx";
let W = async () => {
  try {
    await chatStorage.deleteAllSyncBases();
  } catch (error) {
    console.error("Failed to drop the chats sync bases", error);
  }
};
let G = {
  id: "hzceqz",
};
let J = {
  id: "Z8x6z3",
};
let V = (0, React.createContext)();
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
let e$ = LocalState("useQueueDelaySeconds");
let useSidebarColorHue = LocalState("useSidebarColorHue");
let useCompactSidebarLine = LocalState("useCompactSidebarLine");
let useSidebarWidth = LocalState("useSidebarWidth");
let useContentWidth = LocalState("useContentWidth");
let useModelsSettings = LocalState("useModelsSettings");
let useUserInstalledModelIDs = LocalState("useUserInstalledModelIDs");
let useDismissedNewModelIDs = LocalState("useDismissedNewModelIDs");
let useModelPresets = LocalState("useModelPresets");
let useMemorySettings = LocalState("useMemorySettings");
function e1(e, t) {
  if ("number" == typeof t) {
    let e = t.toString();
    if (e.includes(".")) {
      let [t, s] = e.split(".");
      if (s.length > 10) return Number(`${t}.${s.substring(0, 10)}`);
    }
  }
  return t;
}
let e2 = (e) => ({
  ...JSON.parse(JSON.stringify(e, e1)),
  syncedAt: null,
  deletedAt: null,
});
let e6 = (e, t) => ({
  equal:
    (0, FastJsonStableStringify.default)(e2(e)) ===
    (0, FastJsonStableStringify.default)(e2(t)),
});
let e5 = async (e, t) => {
  console.debug("Chat conflict detected and resolved", e.id);
};
class e7 extends Error {}
class e8 extends Error {}
function SessionProvider({ children }) {
  let d = useServerHostConfig(),
    [syncInitiatedOnDevice, setSyncInitiatedOnDevice] =
      useSyncInitiatedOnDevice(false),
    [syncStats, setSyncStats] = useSyncStats(null),
    [F, x] = React.useState(false),
    [z, N] = React.useState(null),
    [folderList, setFolderList] = useFolderList([]),
    [deletedFolderIDs, setDeletedFolderIDs] = useDeletedFolderIDs([]),
    [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]),
    [tt, ts] = React.useState("init"),
    [tr, ta] = React.useState({}),
    [tn, to] = SyncResponseParser_SyncResponseParser_f([]),
    [deletedPromptIDs, setDeletedPromptIDs] = useDeletedPromptIDs([]),
    [td, tu] = UserCharactersHook(null),
    [deletedCharacterIDs, setDeletedCharacterIDs] = useDeletedCharacterIDs([]),
    [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null),
    [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({}),
    [deletedPluginIDs, setDeletedPluginIDs] = useDeletedPluginIDs([]),
    [deletedMemoryIDs, setDeletedMemoryIDs] = useDeletedMemoryIDs([]),
    [tb, tM] = InstalledPluginsHook(null),
    [tD, tI] = UserMcpConnectionsHook(),
    { setUserMemories } = useUserMemories(EMPTY_MEMORIES),
    [memorySettings, setMemorySettings] = useMemorySettings(
      DEFAULT_MEMORY_SETTINGS,
    ),
    t_ = React.useRef(null),
    tv = React.useRef(null),
    tP = React.useRef(false),
    { i18n } = useLingui(),
    tU = React.useRef({}),
    tK = React.useRef(null),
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
    [sY, sW] = e$(DEFAULT_QUEUE_DELAY_SECONDS),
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
    { exampleChats } = d || {},
    s9 = React.useRef(new EventEmitter()),
    re = React.useMemo(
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
          updater: (e) => {
            let { userProfiles: t } = migrateUserProfileAPIKeys(e);
            setUserProfiles(t);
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
          updater: (e) =>
            setDefaultModelParameters((t) => ({
              ...t,
              ...e,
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
          updater: (e) =>
            setModelsSettings((t) => ({
              ...t,
              ...e,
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
          updater: (e) =>
            setUserPluginSettings((t) => ({
              ...t,
              ...e,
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
          updater: (e) =>
            setCharacterSettings((t) => ({
              ...t,
              ...e,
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
          updater: (e) =>
            setPromptSettings((t) => ({
              ...t,
              ...e,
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
          updater: (e) => {
            e && setLicenseKey(e);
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
          updater: sW,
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
          updater: tI,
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
        sW,
        setSidebarColorHue,
        setCompactSidebarLine,
        setSidebarWidth,
        setContentWidth,
        tI,
        setPluginPresets,
        setMemorySettings,
        setModelsSettings,
        setUserInstalledModelIDs,
        setDismissedNewModelIDs,
        setModelPresets,
      ],
    ),
    rt = ({ key }) => {
      let t = key.split("TM_use")[1],
        s = t ? t[0].toLowerCase() + t.slice(1) : "";
      if (tU.current[s]) {
        tU.current[s] = false;
        return;
      }
      if (re[s]) {
        if (tv.current) {
          tK.current = {
            ...(tK.current || {}),
            [s]: true,
          };
          return;
        }
        setStateUpdateHistory((e) => ({
          ...e,
          [s]: new Date().toISOString(),
        }));
        rs();
      }
    };
  (0, SyncResponseParserSection2.f)("local-storage", rt);
  React.useEffect(() => {
    let e = (e) => {
      rt({
        key: e.detail.name,
      });
    };
    window.addEventListener("async-storage-updated", e);
    return () => {
      window.removeEventListener("async-storage-updated", e);
    };
  }, []);
  React.useEffect(
    () => () => {
      clearTimeout(t_.current);
    },
    [],
  );
  let rs = React.useCallback(
      ({ debounceMs = 3e3 } = {}) => {
        if (JsCookieJsCookie.get("typingmindcloud_token")) {
          t_.current && clearTimeout(t_.current);
          t_.current = setTimeout(() => {
            handleSyncQueueRefRerunRequestedRef({
              syncQueueRef: tv,
              rerunRequestedRef: tP,
              runSync: () => window.__SYNC_WITH_LATEST_VALUES(),
              onSettled: ({ rerunRequested }) => {
                if (tK.current) {
                  setStateUpdateHistory((e) => {
                    let t = Object.keys(tK.current).reduce(
                      (e, t) => ({
                        ...e,
                        [t]: new Date().toISOString(),
                      }),
                      e,
                    );
                    tK.current = null;
                    return t;
                  });
                  rs();
                  return;
                }
                rerunRequested && rs();
              },
            }) ||
              console.debug(
                "Sync already in progress, will run again after it",
              );
          }, debounceMs || 3e3);
          ts("scheduled");
        }
      },
      [setStateUpdateHistory],
    ),
    rr = React.useCallback(async () => {
      let e,
        t = 0,
        s = 0,
        o = "";
      try {
        let l =
            tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [],
          i = [];
        await chatStorage.scanAllLocalBlobs(async (e) => {
          i.push(e);
        });
        let d = new AsyncPriorityQueue({
            concurrency: 2,
          }),
          c = 1 / 0,
          p = false;
        d.on("error", (e) => {
          console.error("upload queue error:", e);
          captureException(e);
        });
        i.forEach((r) => {
          d.add(async () => {
            try {
              let localBlobID = r.localBlobID;
              if (
                "blob_source_draft" === r.source ||
                ("blob_source_skill" === r.source &&
                  r.plugin?.skill?.sync?.blobID)
              )
                return;
              let o = await getBlob(localBlobID);
              if (!o) return;
              let i = new File([o], r.metadata?.name || `file_${localBlobID}`, {
                type: o.type,
              });
              if (!i.size)
                return void console.warn(
                  "Found empty file, skip upload",
                  r.metadata,
                );
              t += 1;
              let d = i.size >= c;
              if (p || d) return;
              let { blobURL, error, errorMessage, blobID } =
                await uploadChatFile({
                  file: i,
                });
              if (errorMessage) {
                "storage_limit_exceeded" === error
                  ? (c = Math.min(c, i.size))
                  : "upload_rate_limited" === error && (p = true);
                if (error) throw new e7(errorMessage);
                throw new e8("Unexpected upload error: " + errorMessage);
              }
              s += 1;
              if ("blob_source_chat" === r.source) {
                let t = r.chat.id || r.chat.chatID;
                await chatStorage.bulkUpdateChatFields({
                  [t]: (s) => {
                    let a = {
                      ...s,
                    };
                    if (
                      !recordBlobUploadOnChat({
                        chat: a,
                        localBlobID,
                        blobPath: r.path,
                        duplicateBlobPath: r.duplicatePath,
                        blobID,
                        blobURL,
                      })
                    )
                      throw new e7(
                        `Content not found for the blob source in plugin data, blobID: ${localBlobID}, chatID: ${t} `,
                      );
                    a.syncedAt = null;
                    return a;
                  },
                });
                "attachmentRegistry" === r.path[0] &&
                  s9.current?.emit("syncChatAttachmentRegistryUpdated", t);
              } else if ("blob_source_agent" === r.source) {
                let agent = r.agent,
                  s = (agent.trainingFiles || []).find(
                    (t) => t.metadata?.localBlobID === localBlobID,
                  );
                if (!s)
                  throw new e7(
                    "Training file not found for the blob source: " +
                      localBlobID,
                  );
                s.metadata.localBlobID = void 0;
                s.sync = {
                  at: new Date(),
                  blobID,
                  url: blobURL,
                };
                agent.syncedAt = null;
                await chatStorage.bulkUpdateAgents({
                  [agent.id]: agent,
                });
              } else if ("blob_source_project" === r.source) {
                let t = l.find((e) => e.id === r.project?.id),
                  s = (t?.settings?.files || []).find(
                    (t) => t.metadata?.localBlobID === localBlobID,
                  );
                if (!s)
                  throw new e7(
                    "File not found for the blob source: " + localBlobID,
                  );
                s.metadata.localBlobID = void 0;
                s.sync = {
                  at: new Date(),
                  blobID,
                  url: blobURL,
                };
                t.syncedAt = null;
                t.updatedAt = new Date();
                setFolderList(l);
              } else if ("blob_source_skill" === r.source) {
                let t = r.plugin?.uuid,
                  s = r.plugin?.skill;
                if (!t || !s || s.localBlobID !== localBlobID)
                  throw new e7(
                    `Skill resource bundle not found for blob: ${localBlobID}`,
                  );
                await chatStorage.bulkUpdateInstalledPlugins({
                  [t]: {
                    skill: {
                      ...s,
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
                      source: r.source,
                      localBlobID,
                      blobLocationDescription: r.blobLocationDescription,
                    },
                  },
                );
                throw new e7(
                  `Unsupported blob source "${r.source}" — blob was uploaded but not linked.`,
                );
              }
            } catch (error) {
              e = error;
              o = r.blobLocationDescription;
              if (!(error instanceof e7)) {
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
        await d.onIdle();
      } catch (error) {
        console.error("general upload blob error", error);
        e = error;
      }
      return {
        pending: t - s,
        total: t,
        uploaded: s,
        error: e,
        blobLocationDescription: o,
      };
    }, [setFolderList]),
    ra = React.useCallback(
      async (e, { resync = false, lastSyncBySections } = {}) => {
        let r,
          a = JsCookieJsCookie.get("typingmindcloud_token");
        if (!a) return;
        try {
          r = (0, ToolboxSection4.f)(a);
        } catch (error) {
          console.error("Failed to parse token", error);
          captureException(error, {
            extra: {
              source: "sync-decode-token",
              partsCount: a.split(".").length,
            },
          });
          return;
        }
        ts("started");
        s9.current?.emit("syncStarted");
        let p = createSyncProgressReporter({
            onProgress: (e) => s9.current?.emit("syncProgress", e),
          }),
          S = 0 === new Date(e).getTime(),
          b = {
            ...defaultExportSelections,
            ...syncSettingsEnabledMap,
          };
        try {
          let a, o;
          x(true);
          N("");
          let m = null,
            A = exceedsStorageAllowance(syncStats || {});
          b.attachments && !A && (m = await rr());
          try {
            a = await buildSyncChangeSet({
              resync,
              settingsEnabledMap: b,
              lastSyncAt: e,
              userSettings: re,
              lastSyncBySections,
              checkIsExampleChat: (e) =>
                (exampleChats?.length ? exampleChats : ExampleChatData.chats)
                  .map((e) => e.chatID)
                  .includes(e),
              skipAPIKeys: d?.managed && !d?.allowGuests && !d?.allowUserAPIKey,
              skipChatUploads: A,
            });
          } catch (error) {
            console.error("fail to get sync data", error);
            captureException(error, {
              extra: {
                source: "sync-get-dataerror",
              },
            });
            N(
              CoreI18n._({
                id: "rl6b8I",
              }),
            );
            ts("error");
            return;
          }
          resync && (await W());
          let T = await handleChatsEpoch({
            chats: a.chats || [],
            epoch: syncStats?.apis?.chatPatch,
            resync,
          });
          a.chats &&
            (a = {
              ...a,
              ...T.requestFields,
            });
          a.supportsUploadAck = true;
          a.supportsSubscriptionsEndpoint = true;
          S && (a.includeChatsToDownload = true);
          ta((e) => ({
            unsyncedChats: e.unsyncedChats,
            pendingChangesCount: a.changesCount,
            blobUploadStatus: m,
          }));
          let P = d?.maxSyncPayloadSize || 4e6,
            E = syncStats?.apis?.gzipUpload && "u" > typeof CompressionStream,
            U =
              syncStats?.apis?.gzipSyncBuffer && "u" > typeof CompressionStream,
            K = (e) =>
              new Response(
                new Blob([e])
                  .stream()
                  .pipeThrough(new CompressionStream("gzip")),
              ).blob(),
            F = async (e) => (E ? K(e) : e);
          async function D() {
            let e = JSON.stringify({
                chats: a.chats,
                folders: a.folders,
                userPrompts: a.userPrompts,
                userCharacters: a.userCharacters,
                plugins: a.plugins,
                userMemories: a.userMemories,
              }),
              t = U
                ? new File([await K(e)], "buffer-data.json.gz", {
                    type: "application/gzip",
                  })
                : new File([e], "buffer-data.json", {
                    type: "application/json",
                  }),
              { blobKey, error, errorMessage } = await uploadChatFile({
                file: t,
                saveToUser: false,
                temporary: true,
              });
            if (errorMessage)
              if (error) throw new e7(errorMessage);
              else throw new e8("Unexpected error: " + errorMessage);
            return "BLOB_BUFFER/" + blobKey;
          }
          let R = await F(
            JSON.stringify({
              allData: a,
              lastSyncAt: e,
            }),
          );
          o = R;
          if (("string" == typeof o ? o.length : o.size) > P) {
            if (a.chatPatches?.length) {
              var I;
              let t;
              t = (I = T).uploads.map((e) => ({
                ...e,
                patch: null,
                messageHashes: void 0,
                baseUploadsSinceFull: 0,
              }));
              T = {
                ...I,
                uploads: t,
                requestFields: handleUploadsPatchesEnabled({
                  uploads: t,
                  patchesEnabled: I.patchesEnabled,
                }),
              };
              a = {
                ...a,
                ...T.requestFields,
              };
              R = await F(
                JSON.stringify({
                  allData: a,
                  lastSyncAt: e,
                }),
              );
            }
            try {
              let t = await D();
              R = await F(
                JSON.stringify({
                  allData: {
                    ...a,
                    chats: [],
                    folders: [],
                    userPrompts: [],
                    userCharacters: [],
                    plugins: [],
                    userMemories: [],
                  },
                  syncBufferID: t,
                  lastSyncAt: e,
                }),
              );
            } catch (error) {
              if (error instanceof e7) {
                N(error.message);
                ts("error");
                setSyncInitiatedOnDevice(true);
                x(false);
                return;
              }
              console.error("failed to send buffer", error);
              captureException(error, {
                extra: {
                  source: "sync-send-buffer",
                  userID: r?.user?.id,
                },
              });
            }
          }
          let O = await handlePathInit2({
            path: "/api/sync-v2/sync",
            init: {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization:
                  "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
                ...(E
                  ? {
                      [SYNC_CONTENT_ENCODING_HEADER]: "gzip",
                      "Content-Encoding": "gzip",
                    }
                  : {}),
              },
              body: R,
            },
          });
          if (O.status >= 400) {
            let e;
            if (503 === O.status) {
              N(
                "Sorry, cloud sync is temporarily disabled. We will resume cloud sync service as soon as possible. Sorry for the inconvenience.",
              );
              ts("error");
              setSyncInitiatedOnDevice(true);
              x(false);
              return;
            }
            try {
              e = await O.clone().json();
            } catch (error) {
              try {
                let e = await O.clone().text();
                console.error("failed to parse json, text=", e);
                captureException(Error("Sync Response Error"), {
                  extra: {
                    source: "sync-error-response",
                    responseText: e,
                    userID: r?.user?.id,
                  },
                });
              } catch (e) {
                console.error("failed to parse response as text", e);
              }
            }
            if (e?.code === "session_revoked_delete_all_data") {
              JsCookieJsCookie.remove("org_token");
              JsCookieJsCookie.remove("typingmindcloud_token");
              window.localStorage.clear();
              await clearAllStorageEntries();
              window.alert("Your session has expired. Please log in again.");
              window.location.reload();
              return;
            }
            413 === O.status || e?.error === "sync_payload_too_large"
              ? N(i18n._(J))
              : N(e?.userMessage || i18n._(G));
            ts("error");
            setSyncInitiatedOnDevice(true);
            x(false);
            e?.syncStats &&
              setSyncStats({
                ...e.syncStats,
                lastSyncAt: syncStats?.lastSyncAt,
                lastSyncBySections: syncStats?.lastSyncBySections,
              });
            return;
          }
          if (!O.ok) {
            N(i18n._(G));
            ts("error");
            setSyncInitiatedOnDevice(true);
            x(false);
            return;
          }
          let L = await parseSyncResponse(O, {
            onItem: p.onItemReceived,
          });
          if (!L.lastSyncAt) {
            console.error(
              "lastSyncAt is missing, probably due to interupted request",
              L,
            );
            N("Sync request is interrupted, please try again.");
            ts("error");
            setSyncInitiatedOnDevice(true);
            x(false);
            return;
          }
          for (let [e, t, s] of [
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
            let r = a[e];
            r?.length &&
              s(() =>
                Lodash.default.difference(
                  tryParseJson(getLocalStorage().getItem(t)) || [],
                  r,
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
            } = L,
            el = new Map([
              ...[...(a.failedChatIDs || []), ...(L.failedChatIDs || [])].map(
                (e) => [e, "save_failed"],
              ),
              ...[...(a.ignoredChatIDs || []), ...(L.ignoredChatIDs || [])].map(
                (e) => [e, "too_large"],
              ),
            ]),
            ei = new Map(
              (updatedChats || []).map((e) => [
                e.data?.chatID || e.data?.id,
                e,
              ]),
            ),
            ed = new Set(processedChatIDs || []),
            eu = new Set(L.retryChatIDs || []),
            ec = [],
            ep = T.uploads.map((e) => e.chat),
            ef = new Set(
              getUnackedPatchChatIds({
                chatUploads: T,
                ackedChatIDs: ed,
                retryChatIDs: eu,
              }),
            );
          for (let e of ep) {
            let t = e.chatID || e.id,
              s = ei.get(t);
            if (!(s?.deletedAt || ed.has(t) || ef.has(t))) {
              ec.push(t);
              el.has(t) || eu.has(t) || el.set(t, "save_failed");
            }
          }
          for (let [e, t] of ei) t.deletedAt && el.delete(e);
          let ey = new Set([...el.keys(), ...eu, ...ef]);
          if (ec.length) {
            console.warn(
              "Some chats were not processed by the server during sync.",
              ec,
            );
            metrics.count("unprocessed_chats_sync", ec.length);
          }
          newToken &&
            JsCookieJsCookie.set("typingmindcloud_token", newToken, {
              expires: 180,
              sameSite: "lax",
              secure: true,
            });
          p.onSavingStarted({
            chatsCount: updatedChats?.length || 0,
          });
          await handleEpochUpdatedChats({
            epoch: L.apis?.chatPatch,
            updatedChats,
          });
          if (updatedChats && updatedChats.length) {
            let e,
              t = updatedChats.map((e) => ({
                ...e.data,
                deletedAt: e.deletedAt,
              }));
            await Promise.all(
              ((e = async (e) => {
                let t = "CHAT_" + e.chatID;
                if (e.deletedAt) return void (await getAppStorage().del(t));
                if (ey.has(e.chatID || e.id)) return;
                let s = await getAppStorage().get(t);
                if (!s) return void (await getAppStorage().set(t, e));
                let r = null === s.syncedAt;
                if (r) {
                  void 0 === s.folderID &&
                    void 0 !== e.folderID &&
                    (s.folderID = e.folderID);
                  e.tokenUsage = roundTokenUsage(e.tokenUsage);
                  s.tokenUsage = roundTokenUsage(s.tokenUsage);
                }
                let a = (({ remoteChat, localChat }) => {
                    let s = null === localChat.syncedAt,
                      r = s ? localChat : remoteChat,
                      a = s ? remoteChat : localChat,
                      n = {
                        ...r,
                      };
                    if (!s) {
                      let { resolvedMessages } =
                        handleRemoteMessagesLocalMessages({
                          remoteMessages: remoteChat.messages || [],
                          localMessages: localChat.messages || [],
                          deletedMessageUUIDs:
                            remoteChat.syncMetadata?.deletedMessageUUIDs || [],
                          deletedResponseIDs:
                            remoteChat.syncMetadata?.deletedResponseIDs || [],
                        });
                      n.messages = resolvedMessages;
                    }
                    let o = new Set([
                      ...(r.syncMetadata?.deletedAttachmentIDs || []),
                      ...(a.syncMetadata?.deletedAttachmentIDs || []),
                    ]);
                    if (r.attachmentRegistry || a.attachmentRegistry) {
                      let e = {
                        ...a.attachmentRegistry,
                      };
                      for (let [t, s] of Object.entries(
                        r.attachmentRegistry || {},
                      ))
                        (!e[t]?.sync || s.sync) && (e[t] = s);
                      for (let t of o) delete e[t];
                      n.attachmentRegistry = e;
                    }
                    o.size &&
                      (n.syncMetadata = {
                        ...r.syncMetadata,
                        deletedAttachmentIDs: [...o].slice(-100),
                      });
                    return n;
                  })({
                    remoteChat: e,
                    localChat: s,
                  }),
                  { equal } = e6(e, a);
                equal || e5(e, a).catch(console.error);
                await getAppStorage().set(t, {
                  ...a,
                  syncedAt: equal ? e.syncedAt : null,
                });
                r || s9.current?.emit("syncChatUpdated", e.id);
              }),
              t.map((t) => withChatLock(t.chatID, () => e(t)))).map((e) =>
                e.then(p.onChatSaved),
              ),
            );
          }
          let eg = ep.filter(
            (e) =>
              ed.has(e.chatID || e.id) &&
              !ey.has(e.chatID || e.id) &&
              !ei.has(e.chatID || e.id),
          );
          eg.length &&
            (await chatStorage.bulkUpdateChatFields(
              Object.fromEntries(
                eg.map((e) => [
                  e.chatID || e.id,
                  (t) => {
                    let { equal } = e6(e, t);
                    return equal
                      ? {
                          syncedAt: L.lastSyncAt,
                        }
                      : {
                          syncedAt: null,
                        };
                  },
                ]),
              ),
            ));
          let { droppedBasesDeleted } = await handleChatUploadsAckedChatIDs({
            chatUploads: T,
            ackedChatIDs: ed,
            retryChatIDs: eu,
            resync,
          });
          if (updatedFolders && updatedFolders.length) {
            let e =
                tryParseJson(getLocalStorage().getItem("TM_useFolderList")) ||
                [],
              t = [
                ...updatedFolders.map((e) => ({
                  ...e.data,
                  deletedAt: e.deletedAt,
                })),
                ...e,
              ],
              s =
                tryParseJson(
                  getLocalStorage().getItem("TM_useDeletedFolderIDs"),
                ) || [],
              r = t
                .filter((e, t, s) => t === s.findIndex((t) => t.id === e.id))
                .filter((e) => !e.deletedAt)
                .filter((e) => -1 === s.indexOf(e.id))
                .map((e) => ({
                  ...e,
                  chatIDs: void 0,
                }));
            r.sort((e, t) => e.order - t.order);
            setFolderList(r);
          }
          updatedPrompts &&
            updatedPrompts.length &&
            (await to((e) =>
              [
                ...updatedPrompts.map((e) => ({
                  ...e.data,
                  deletedAt: e.deletedAt,
                })),
                ...e,
              ]
                .filter((e, t, s) => t === s.findIndex((t) => t.id === e.id))
                .filter((e) => !e.deletedAt)
                .filter((e) => -1 === deletedPromptIDs.indexOf(e.id)),
            ));
          updatedCharacters &&
            updatedCharacters.length &&
            (await tu((e) =>
              [
                ...updatedCharacters.map((e) => ({
                  ...e.data,
                  deletedAt: e.deletedAt,
                })),
                ...e,
              ]
                .filter((e, t, s) => t === s.findIndex((t) => t.id === e.id))
                .filter((e) => !e.deletedAt)
                .filter((e) => -1 === deletedCharacterIDs.indexOf(e.id)),
            ));
          updatedPlugins &&
            updatedPlugins.length &&
            (await tM((e) =>
              [
                ...updatedPlugins.map((e) => ({
                  ...e.data,
                  deletedAt: e.deletedAt,
                })),
                ...e,
              ]
                .filter(
                  (e, t, s) => t === s.findIndex((t) => t.uuid === e.uuid),
                )
                .filter((e) => !e.deletedAt)
                .filter((e) => -1 === deletedPluginIDs.indexOf(e.uuid)),
            ));
          updatedMemories &&
            updatedMemories.length &&
            (await setUserMemories((e) => {
              let t = Array.isArray(e) ? e : [];
              return [
                ...updatedMemories.map((e) => ({
                  ...e.data,
                  deletedAt: e.deletedAt,
                })),
                ...t,
              ]
                .filter((e, t, s) => t === s.findIndex((t) => t.id === e.id))
                .filter((e) => !e.deletedAt)
                .filter((e) => -1 === deletedMemoryIDs.indexOf(e.id));
            }));
          if (updatedUserSettings) {
            let e = ({ providerID, updates }) => {
                setProviderSettings((s = {}) => ({
                  ...s,
                  [providerID]: {
                    ...(s?.[providerID] || {}),
                    ...updates,
                  },
                }));
              },
              t = {
                temperature: (e) => {
                  tU.current.defaultModelParameters = true;
                  setDefaultModelParameters((t) => ({
                    ...t,
                    temperature: e,
                  }));
                },
                presencePenalty: (e) => {
                  tU.current.defaultModelParameters = true;
                  setDefaultModelParameters((t) => ({
                    ...t,
                    presencePenalty: e,
                  }));
                },
                frequencyPenalty: (e) => {
                  tU.current.defaultModelParameters = true;
                  setDefaultModelParameters((t) => ({
                    ...t,
                    frequencyPenalty: e,
                  }));
                },
                topP: (e) => {
                  tU.current.defaultModelParameters = true;
                  setDefaultModelParameters((t) => ({
                    ...t,
                    topP: e,
                  }));
                },
                topK: (e) => {
                  tU.current.defaultModelParameters = true;
                  setDefaultModelParameters((t) => ({
                    ...t,
                    topK: e,
                  }));
                },
                maxTokens: (e) => {
                  tU.current.defaultModelParameters = true;
                  setDefaultModelParameters((t) => ({
                    ...t,
                    maxTokens: e,
                  }));
                },
                safetySettings: (e) => {
                  tU.current.defaultModelParameters = true;
                  setDefaultModelParameters((t) => ({
                    ...t,
                    safetySettings: e,
                  }));
                },
                promptCachingEnabled: (e) => {
                  tU.current.defaultModelParameters = true;
                  setDefaultModelParameters((t) => ({
                    ...t,
                    promptCachingEnabled: e,
                  }));
                },
                reasoningEffort: (e) => {
                  tU.current.defaultModelParameters = true;
                  setDefaultModelParameters((t) => ({
                    ...t,
                    reasoningEffort: e,
                  }));
                },
                contextLimit: (e) => {
                  tU.current.defaultModelParameters = true;
                  setDefaultModelParameters((t) => ({
                    ...t,
                    contextLimit: e,
                  }));
                },
                openAIAPIKey: (t) => {
                  tU.current.providerSettings = true;
                  e({
                    providerID: "openai",
                    updates: {
                      apiKey: t,
                    },
                  });
                },
                openAIOrgID: (t) => {
                  tU.current.providerSettings = true;
                  e({
                    providerID: "openai",
                    updates: {
                      openAIOrgID: t,
                    },
                  });
                },
                currentCompletionEndpoint: (t) => {
                  tU.current.providerSettings = true;
                  e({
                    providerID: "openai",
                    updates: {
                      endpoint: t,
                    },
                  });
                },
                anthropicAPIKey: (t) => {
                  tU.current.providerSettings = true;
                  e({
                    providerID: "anthropic",
                    updates: {
                      apiKey: t,
                    },
                  });
                },
                currentAnthropicEndpoint: (t) => {
                  tU.current.providerSettings = true;
                  e({
                    providerID: "anthropic",
                    updates: {
                      endpoint: t,
                    },
                  });
                },
                geminiAPIKey: (t) => {
                  tU.current.providerSettings = true;
                  e({
                    providerID: "google",
                    updates: {
                      apiKey: t,
                    },
                  });
                },
                modelIDsOrder: (e) => {
                  if (Array.isArray(e)) {
                    tU.current.userInstalledModelIDs = true;
                    setUserInstalledModelIDs((t) =>
                      [...t].sort(
                        (t, s) =>
                          (e.indexOf(t) + 1 || 1e4) - (e.indexOf(s) + 1 || 1e4),
                      ),
                    );
                  }
                },
                hiddenModelIDs: (e) => {
                  if (Array.isArray(e)) {
                    tU.current.userInstalledModelIDs = true;
                    setUserInstalledModelIDs((t) => {
                      let s = new Set(t);
                      e.forEach((e) => s.delete(e));
                      return Array.from(s);
                    });
                  }
                },
              };
            Object.keys(updatedUserSettings).forEach((e) => {
              let s =
                re[e]?.updater ||
                t[e] ||
                function () {
                  console.error(
                    "Updater for this setting not found",
                    e,
                    updatedUserSettings,
                  );
                };
              t[e] && metrics.count("legacy_sync_updater_" + e, 1);
              if (b[re[e]?.section]) {
                tU.current[e] = true;
                s(updatedUserSettings[e]);
              }
            });
            setStateUpdateHistory((e) => {
              let t = {
                ...e,
              };
              Object.keys(updatedUserSettings).forEach((e) => {
                t[e] = updatedHistory[e];
              });
              return t;
            });
          }
          let em = Array.from(el, ([e, t]) => ({
            chatID: e,
            reason: t,
          }));
          resync &&
            ey.size &&
            (await chatStorage.bulkUpdateChatFields(
              Object.fromEntries(
                Array.from(ey, (e) => [
                  e,
                  {
                    syncedAt: null,
                  },
                ]),
              ),
            ));
          ta((e) => ({
            unsyncedChats: Lodash.default.isEqual(e.unsyncedChats, em)
              ? e.unsyncedChats
              : em,
            blobUploadStatus: m,
          }));
          setSyncStats({
            lastSyncAt: L.lastSyncAt,
            totalUsageBytes: L.totalUsageBytes,
            totalKBUsageBytes: L.totalKBUsageBytes,
            limitUsageBytes: L.limitUsageBytes,
            isPaid: L.isPaid,
            apis: L.apis,
            storageBreakdown: L.storageBreakdown,
            lastSyncBySections: SYNC_SECTIONS.reduce(
              (e, t) => ({
                ...e,
                [t]: b[t]
                  ? syncStats?.lastSyncAt
                  : syncStats?.lastSyncBySections
                    ? syncStats?.lastSyncBySections[t]
                    : null,
              }),
              {},
            ),
          });
          p.onFinished();
          ts("ready");
          setSyncInitiatedOnDevice(true);
          let eS = A && !exceedsStorageAllowance(L),
            ew = ef.size > 0 && droppedBasesDeleted;
          (eS || ew) && rs();
          let eb = !!updatedChats?.length || eg.length > 0;
          setTimeout(() => {
            s9.current?.emit("syncCompleted", {
              chatsChanged: eb,
            });
          }, 100);
          let eM =
            (updatedFolders?.length || 0) +
            (updatedPrompts?.length || 0) +
            (updatedChats?.length || 0) +
            (updatedCharacters?.length || 0) +
            (updatedPlugins?.length || 0) +
            (updatedMemories?.length || 0);
          if (
            0 === eM &&
            0 === a.changesCount &&
            false === checksumMatched &&
            checksumServerDiff
          ) {
            console.debug(
              "Inconsistent server/client data detected!",
              checksumServerDiff,
            );
            let e = await collectMatchingResourceIds(
              checksumServerDiff.missing,
            );
            for (let t of (console.debug("server missing items", e), e))
              "chat" === t.type
                ? await chatStorage.bulkUpdateChatFields({
                    [t.id]: {
                      syncedAt: null,
                    },
                  })
                : "folder" === t.type
                  ? setFolderList((e) =>
                      e.map((e) =>
                        e.id === t.id
                          ? {
                              ...e,
                              syncedAt: null,
                            }
                          : e,
                      ),
                    )
                  : "prompt" === t.type
                    ? await to((e) =>
                        e.map((e) =>
                          e.id === t.id
                            ? {
                                ...e,
                                syncedAt: null,
                              }
                            : e,
                        ),
                      )
                    : "character" === t.type
                      ? await tu((e) =>
                          e.map((e) =>
                            e.id === t.id
                              ? {
                                  ...e,
                                  syncedAt: null,
                                }
                              : e,
                          ),
                        )
                      : "plugin" === t.type
                        ? await tM((e) =>
                            e.map((e) =>
                              e.uuid === t.id
                                ? {
                                    ...e,
                                    syncedAt: null,
                                  }
                                : e,
                            ),
                          )
                        : "memory" === t.type &&
                          (await setUserMemories((e) =>
                            (Array.isArray(e) ? e : []).map((e) =>
                              e.id === t.id
                                ? {
                                    ...e,
                                    syncedAt: null,
                                  }
                                : e,
                            ),
                          ));
          }
        } catch (error) {
          if (error instanceof e7) {
            N(error.message);
            ts("error");
            setSyncInitiatedOnDevice(true);
            x(false);
            return;
          }
          console.error("sync error", error);
          captureException(error, {
            extra: {
              source: "sync-error",
              userID: r?.user?.id,
            },
          });
          N(
            CoreI18n._({
              id: "cNnfG2",
            }),
          );
          ts("error");
        }
        x(false);
      },
      [
        setSyncStats,
        setFolderList,
        setDeletedFolderIDs,
        setDeletedChatIDs,
        tM,
        setDeletedPluginIDs,
        setDeletedMemoryIDs,
        tu,
        to,
        d,
        N,
        ts,
        ta,
        setSyncInitiatedOnDevice,
        x,
        setDeletedCharacterIDs,
        setDeletedPromptIDs,
        setStateUpdateHistory,
        setUserMemories,
        re,
        deletedPluginIDs,
        deletedMemoryIDs,
        deletedCharacterIDs,
        deletedPromptIDs,
        i18n,
        exampleChats,
        syncStats,
        syncSettingsEnabledMap,
        rr,
        setDefaultModelParameters,
        setUserInstalledModelIDs,
        setProviderSettings,
        rs,
      ],
    ),
    rn = React.useCallback(
      () =>
        handleSyncQueueRefRerunRequestedRef({
          syncQueueRef: tv,
          rerunRequestedRef: tP,
          runSync: () =>
            ra(new Date(0), {
              resync: true,
            }),
          onSettled: ({ rerunRequested }) => {
            console.debug("Resync finished");
            rerunRequested && rs();
          },
          startEvenIfRunning: true,
        }),
      [ra, rs],
    ),
    ro = React.useCallback(
      () =>
        ra(syncStats?.lastSyncAt || new Date(0), {
          lastSyncBySections: syncStats?.lastSyncBySections,
        }),
      [syncStats, ra],
    ),
    rl = React.useCallback(async () => {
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
      sW(DEFAULT_QUEUE_DELAY_SECONDS);
      setSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
      setCompactSidebarLine(false);
      setSidebarWidth("");
      setContentWidth(DEFAULT_CONTENT_WIDTH);
      tI([]);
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
      sW,
      setSidebarColorHue,
      setCompactSidebarLine,
      setSidebarWidth,
      setContentWidth,
      tI,
    ]);
  React.useEffect(() => {
    window.__SYNC_WITH_LATEST_VALUES = ro;
  }, [ro]);
  let ri = React.useMemo(
    () => ({
      syncLoading: F,
      syncError: z,
      syncStats,
      setSyncStats,
      sync: ro,
      reSyncEverything: rn,
      scheduleSync: rs,
      syncStatus: tt,
      syncDetails: tr,
      lastVerifiedToken,
      syncEventRef: s9,
      resetUserSettings: rl,
    }),
    [
      F,
      z,
      syncStats,
      setSyncStats,
      ro,
      rn,
      rs,
      tt,
      tr,
      lastVerifiedToken,
      s9,
      rl,
    ],
  );
  return <V.Provider value={ri}>{children}</V.Provider>;
}
const useSession = () => React.useContext(V);
export {
  ChatStorageSection5,
  getChatId,
  handleUploadsPatchesEnabled,
  getUnackedPatchChatIds,
};
export { useUserMemories };
export { SessionProvider, useSession };
