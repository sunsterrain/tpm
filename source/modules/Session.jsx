import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { EventEmitterAdapterApi as EventEmitterAdapterApiImport } from "./state/EventEmitterAdapter.jsx";
import { AsyncPriorityQueueApi as AsyncPriorityQueueApiImport } from "./state/AsyncPriorityQueue.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "./ChatStorage.jsx";
import { ChatStorageSection17 as ChatStorageSection17Import } from "./ChatStorage.jsx";
import { ToolboxSection4 as ToolboxSection4Import } from "./Toolbox.jsx";
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as LodashPackage from "lodash";
const LodashImport = LodashPackage;
import * as FastJsonStableStringifyPackage from "fast-json-stable-stringify";
const FastJsonStableStringifyImport = FastJsonStableStringifyPackage;
import * as SentryBrowserPackage from "@sentry/browser";
const SentryBrowserImport = {
  y: SentryBrowserPackage["captureException"],
  T: SentryBrowserPackage["captureMessage"],
  N: SentryBrowserPackage["setUser"],
  K: SentryBrowserPackage["flush"]
};
import * as SentryBrowserPackage2 from "@sentry/browser";
const SentryBrowserImport2 = {
  f: SentryBrowserPackage2["metrics"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "./state/ApplicationConstants.jsx";
import { SyncResponseParserApi as SyncResponseParserApiImport } from "./state/SyncResponseParser.jsx";
import { ToolboxSection2 as ToolboxSection2Import } from "./Toolbox.jsx";
import { SyncResponseParserSection3 as SyncResponseParserSection3Import } from "./state/SyncResponseParser.jsx";
import { LocalStateApi as LocalStateApiImport } from "./LocalState.jsx";
import { StorageApi as StorageApiImport } from "./Storage.jsx";
import { SyncResponseParserSection2 as SyncResponseParserSection2Import } from "./state/SyncResponseParser.jsx";
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { SyncResponseParserSection1 as SyncResponseParserSection1Import } from "./state/SyncResponseParser.jsx";
import { UserCharactersHookApi as UserCharactersHookApiImport } from "./agents/UserCharactersHook.jsx";
import { InstalledPluginsHookApi as InstalledPluginsHookApiImport } from "./plugins/InstalledPluginsHook.jsx";
import { ExampleChatDataApi as ExampleChatDataApiImport } from "./data/ExampleChatData.jsx";
import { ChatStorageSection6 as ChatStorageSection6Import } from "./ChatStorage.jsx";
import { ServerHostConfigContextApi as ServerHostConfigContextApiImport } from "./state/ServerHostConfigContext.jsx";
import { UserMcpConnectionsHookApi as UserMcpConnectionsHookApiImport } from "./plugins/UserMcpConnectionsHook.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "./agents/MemoryCommandRuntime.jsx";
import { MemoryCommandRuntimeSection5 as MemoryCommandRuntimeSection5Import } from "./agents/MemoryCommandRuntime.jsx";
import { MemoryCommandRuntimeSection3 as MemoryCommandRuntimeSection3Import } from "./agents/MemoryCommandRuntime.jsx";
import { DefaultModelParametersHookApi as DefaultModelParametersHookApiImport } from "./providers/DefaultModelParametersHook.jsx";
import * as ObjectSizeofPackage from "object-sizeof";
const ObjectSizeofImport = ObjectSizeofPackage;
import { ChatStorageSection5 as ChatStorageSection5Import } from "./ChatStorage.jsx";
let SessionSection1;
let SessionApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var EventEmitterAdapterApi = EventEmitterAdapterApiImport;
var AsyncPriorityQueueApi = AsyncPriorityQueueApiImport;
var ChatStorageSection8 = ChatStorageSection8Import;
var ChatStorageSection17 = ChatStorageSection17Import;
var ToolboxSection4 = ToolboxSection4Import;
var LinguiCore = LinguiCoreImport;
var Lodash = LodashImport;
var FastJsonStableStringify = FastJsonStableStringifyImport;
var SentryBrowser = SentryBrowserImport;
var SentryBrowser2 = SentryBrowserImport2;
var React = ReactImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var ApplicationConstantsApi = ApplicationConstantsApiImport;
var SyncResponseParserApi = SyncResponseParserApiImport;
var ToolboxSection2 = ToolboxSection2Import;
var SyncResponseParserSection3 = SyncResponseParserSection3Import;
var LocalStateApi = LocalStateApiImport;
var StorageApi = StorageApiImport;
var SyncResponseParserSection2 = SyncResponseParserSection2Import;
var JsCookie = JsCookieImport;
var LinguiReact = LinguiReactImport;
var SyncResponseParserSection1 = SyncResponseParserSection1Import;
var UserCharactersHookApi = UserCharactersHookApiImport;
var InstalledPluginsHookApi = InstalledPluginsHookApiImport;
var ExampleChatDataApi = ExampleChatDataApiImport;
import { handleRemoteResponsesLocalResponses } from "./SessionParts/handleRemoteResponsesLocalResponses.jsx";
import { handleRemoteMessagesLocalMessages } from "./SessionParts/handleRemoteMessagesLocalMessages.jsx";
var ChatStorageSection6 = ChatStorageSection6Import;
var ServerHostConfigContextApi = ServerHostConfigContextApiImport;
var UserMcpConnectionsHookApi = UserMcpConnectionsHookApiImport;
MemoryCommandRuntimeApiImport;
var MemoryCommandRuntimeSection5 = MemoryCommandRuntimeSection5Import;
var MemoryCommandRuntimeSection3 = MemoryCommandRuntimeSection3Import;
let B = "TM_useUserMemories";
let F = "update-user-memories";
let x = (0, ChatUtilitiesApi.q_)();
let R = (e = MemoryCommandRuntimeSection5.u) => {
  let [t, s] = (0, React.useState)(e),
    [r, a] = (0, React.useState)(false);
  (0, React.useEffect)(() => {
    let e = () => x(async () => {
      let e = await (0, StorageApi.T)().get(B);
      s(Array.isArray(e) ? e : MemoryCommandRuntimeSection5.u), a(true);
    });
    return e(), window.addEventListener(F, e), () => {
      window.removeEventListener(F, e);
    };
  }, []);
  let n = (0, React.useCallback)(e => x(async () => {
      let t = await (0, StorageApi.T)().get(B),
        r = Array.isArray(t) ? t : MemoryCommandRuntimeSection5.u,
        a = "function" == typeof e ? e(r) : e;
      s(a), await (0, StorageApi.T)().set(B, a), window.dispatchEvent(new Event(F));
    }), []),
    o = (0, React.useCallback)(() => x(async () => {
      let e = await (0, StorageApi.T)().get(B);
      return Array.isArray(e) ? e : MemoryCommandRuntimeSection5.u;
    }), []),
    l = (0, React.useCallback)(({
      entity,
      entityID
    }) => {
      let r = Array.isArray(t) ? t : MemoryCommandRuntimeSection5.u;
      return (0, MemoryCommandRuntimeSection3.$)({
        store: r,
        scopes: [{
          scope: entity,
          entityID
        }]
      }).sort((e, t) => new Date(t.updatedAt) - new Date(e.updatedAt));
    }, [t]);
  return {
    userMemories: t,
    setUserMemories: n,
    loaded: r,
    getLatestUserMemories: o,
    getMemoriesByEntity: l
  };
};
SessionSection1 = {
  f: R
};
var DefaultModelParametersHookApi = DefaultModelParametersHookApiImport;
ObjectSizeofImport;
import { handleSyncQueueRefRerunRequestedRef } from "./SessionParts/handleSyncQueueRefRerunRequestedRef.jsx";
var ChatStorageSection5 = ChatStorageSection5Import;
let N = e => e.chatID || e.id;
let handleUploadsPatchesEnabled = ({
  uploads,
  patchesEnabled
}) => patchesEnabled ? {
  chats: uploads.filter(e => !e.patch).map(e => e.chat),
  chatPatches: uploads.filter(e => e.patch).map(e => e.patch),
  chatRevisions: Object.fromEntries(uploads.filter(e => !e.patch).map(e => [e.chatID, e.revision]))
} : {
  chats: uploads.map(e => e.chat)
};
import { handleChatsEpoch } from "./SessionParts/handleChatsEpoch.jsx";
let q = ({
  chatUploads,
  ackedChatIDs,
  retryChatIDs
}) => chatUploads.uploads.filter(e => e.patch && !ackedChatIDs.has(e.chatID) && !retryChatIDs.has(e.chatID)).map(e => e.chatID);
import { handleChatUploadsAckedChatIDs } from "./SessionParts/handleChatUploadsAckedChatIDs.jsx";
import { handleEpochUpdatedChats } from "./SessionParts/handleEpochUpdatedChats.jsx";
let W = async () => {
  try {
    await ChatStorageSection17.T.deleteAllSyncBases();
  } catch (error) {
    console.error("Failed to drop the chats sync bases", error);
  }
};
let G = {
  id: "hzceqz"
};
let J = {
  id: "Z8x6z3"
};
let V = (0, React.createContext)();
let useSyncStats = (0, LocalStateApi.f)("useSyncStats");
let useFolderList = (0, LocalStateApi.f)("useFolderList");
let useDeletedFolderIDs = (0, LocalStateApi.f)("useDeletedFolderIDs");
let useDeletedChatIDs = (0, LocalStateApi.f)("useDeletedChatIDs");
let useDeletedPromptIDs = (0, LocalStateApi.f)("useDeletedPromptIDs");
let useDeletedCharacterIDs = (0, LocalStateApi.f)("useDeletedCharacterIDs");
let useLastVerifiedToken = (0, LocalStateApi.f)("useLastVerifiedToken");
let useSyncSettingsEnabledMap = (0, LocalStateApi.f)("useSyncSettingsEnabledMap");
let useStateUpdateHistory = (0, LocalStateApi.f)("useStateUpdateHistory");
let useDeletedPluginIDs = (0, LocalStateApi.f)("useDeletedPluginIDs");
let useDeletedMemoryIDs = (0, LocalStateApi.f)("useDeletedMemoryIDs");
let useKeyboardShortcuts = (0, LocalStateApi.f)("useKeyboardShortcuts");
let useDefaultModel = (0, LocalStateApi.f)("useDefaultModel");
let useDefaultSystemMessage = (0, LocalStateApi.f)("useDefaultSystemMessage");
let useStreaming = (0, LocalStateApi.f)("useStreaming");
let useAutomaticTitle = (0, LocalStateApi.f)("useAutomaticTitle");
let useSuggestKeywords = (0, LocalStateApi.f)("useSuggestKeywords");
let useContextSummarySettings = (0, LocalStateApi.f)("useContextSummarySettings");
let useFinalizeResponseSettings = (0, LocalStateApi.f)("useFinalizeResponseSettings");
let useEnhancedRendering = (0, LocalStateApi.f)("useEnhancedRendering");
let useSearchEngine = (0, LocalStateApi.f)("useSearchEngine");
let useUserProfiles = (0, LocalStateApi.f)("useUserProfiles");
let useCustomModels = (0, LocalStateApi.f)("useCustomModels");
let useLatestSeenUpdate = (0, LocalStateApi.f)("useLatestSeenUpdate");
let useHiddenButtons = (0, LocalStateApi.f)("useHiddenButtons");
let useActionButtonsLabel = (0, LocalStateApi.f)("useActionButtonsLabel");
let useFontSize = (0, LocalStateApi.f)("useFontSize");
let useCustomSearchEngineID = (0, LocalStateApi.f)("useCustomSearchEngineID");
let useCustomSearchAPIKey = (0, LocalStateApi.f)("useCustomSearchAPIKey");
let useUserPluginSettings = (0, LocalStateApi.f)("useUserPluginSettings");
let usePluginPresets = (0, LocalStateApi.f)("usePluginPresets");
let useCharacterSettings = (0, LocalStateApi.f)("useCharacterSettings");
let usePinnedCharacterOrder = (0, LocalStateApi.f)("usePinnedCharacterOrder");
let usePinnedCharacterLayout = (0, LocalStateApi.f)("usePinnedCharacterLayout");
let usePromptSettings = (0, LocalStateApi.f)("usePromptSettings");
let useExtensionURLs = (0, LocalStateApi.f)("useExtensionURLs");
let useProviderSettings = (0, LocalStateApi.f)("useProviderSettings");
let useSyncInitiatedOnDevice = (0, LocalStateApi.f)("useSyncInitiatedOnDevice");
let useLicenseKey = (0, LocalStateApi.f)("useLicenseKey");
let useSentFirstMessage = (0, LocalStateApi.f)("useSentFirstMessage");
let useDismissedOnboarding = (0, LocalStateApi.f)("useDismissedOnboarding");
let useTitleGenerationSettings = (0, LocalStateApi.f)("useTitleGenerationSettings");
let useSideChatSettings = (0, LocalStateApi.f)("useSideChatSettings");
let useSoundMode = (0, LocalStateApi.f)("useSoundMode");
let useReopenPreviousChat = (0, LocalStateApi.f)("useReopenPreviousChat");
let useAutoArchiveOldChats = (0, LocalStateApi.f)("useAutoArchiveOldChats");
let useAutoDeleteArchivedChats = (0, LocalStateApi.f)("useAutoDeleteArchivedChats");
let useCustomNumberMessagesToLoad = (0, LocalStateApi.f)("useCustomNumberMessagesToLoad");
let e$ = (0, LocalStateApi.f)("useQueueDelaySeconds");
let useSidebarColorHue = (0, LocalStateApi.f)("useSidebarColorHue");
let useCompactSidebarLine = (0, LocalStateApi.f)("useCompactSidebarLine");
let useSidebarWidth = (0, LocalStateApi.f)("useSidebarWidth");
let useContentWidth = (0, LocalStateApi.f)("useContentWidth");
let useModelsSettings = (0, LocalStateApi.f)("useModelsSettings");
let useUserInstalledModelIDs = (0, LocalStateApi.f)("useUserInstalledModelIDs");
let useDismissedNewModelIDs = (0, LocalStateApi.f)("useDismissedNewModelIDs");
let useModelPresets = (0, LocalStateApi.f)("useModelPresets");
let useMemorySettings = (0, LocalStateApi.f)("useMemorySettings");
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
let e2 = e => ({
  ...JSON.parse(JSON.stringify(e, e1)),
  syncedAt: null,
  deletedAt: null
});
let e6 = (e, t) => ({
  equal: (0, FastJsonStableStringify.default)(e2(e)) === (0, FastJsonStableStringify.default)(e2(t))
});
let e5 = async (e, t) => {
  console.debug("Chat conflict detected and resolved", e.id);
};
class e7 extends Error {}
class e8 extends Error {}
SessionApi = {
  U: function ({
    children
  }) {
    let d = (0, ServerHostConfigContextApi.H)(),
      [syncInitiatedOnDevice, setSyncInitiatedOnDevice] = useSyncInitiatedOnDevice(false),
      [syncStats, setSyncStats] = useSyncStats(null),
      [F, x] = (0, React.useState)(false),
      [z, N] = (0, React.useState)(null),
      [folderList, setFolderList] = useFolderList([]),
      [deletedFolderIDs, setDeletedFolderIDs] = useDeletedFolderIDs([]),
      [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]),
      [tt, ts] = (0, React.useState)("init"),
      [tr, ta] = (0, React.useState)({}),
      [tn, to] = (0, SyncResponseParserSection1.f)([]),
      [deletedPromptIDs, setDeletedPromptIDs] = useDeletedPromptIDs([]),
      [td, tu] = (0, UserCharactersHookApi.f)(null),
      [deletedCharacterIDs, setDeletedCharacterIDs] = useDeletedCharacterIDs([]),
      [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null),
      [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({}),
      [deletedPluginIDs, setDeletedPluginIDs] = useDeletedPluginIDs([]),
      [deletedMemoryIDs, setDeletedMemoryIDs] = useDeletedMemoryIDs([]),
      [tb, tM] = (0, InstalledPluginsHookApi.f)(null),
      [tD, tI] = (0, UserMcpConnectionsHookApi.f)(),
      {
        setUserMemories
      } = R(MemoryCommandRuntimeSection5.u),
      [memorySettings, setMemorySettings] = useMemorySettings(MemoryCommandRuntimeSection5.l),
      t_ = (0, React.useRef)(null),
      tv = (0, React.useRef)(null),
      tP = (0, React.useRef)(false),
      {
        i18n
      } = (0, LinguiReact.z)(),
      tU = (0, React.useRef)({}),
      tK = (0, React.useRef)(null),
      [keyboardShortcuts, setKeyboardShortcuts] = useKeyboardShortcuts(ChatUtilitiesApi.keyboardShortcuts),
      [defaultModel, setDefaultModel] = useDefaultModel(ChatUtilitiesApi.defaultModelId),
      [defaultSystemMessage, setDefaultSystemMessage] = useDefaultSystemMessage(ChatUtilitiesApi.defaultSystemPrompt),
      {
        setDefaultModelParameters
      } = (0, DefaultModelParametersHookApi.f)(),
      [streaming, setStreaming] = useStreaming(true),
      [automaticTitle, setAutomaticTitle] = useAutomaticTitle(true),
      [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true),
      [contextSummarySettings, setContextSummarySettings] = useContextSummarySettings({
        enabled: true,
        prompt: ApplicationConstantsApi.J
      }),
      [finalizeResponseSettings, setFinalizeResponseSettings] = useFinalizeResponseSettings({
        prompt: ApplicationConstantsApi.h
      }),
      [enhancedRendering, setEnhancedRendering] = useEnhancedRendering(true),
      [searchEngine, setSearchEngine] = useSearchEngine("google"),
      [userProfiles, setUserProfiles] = useUserProfiles([]),
      [stateUpdateHistory, setStateUpdateHistory] = useStateUpdateHistory({}),
      [customModels, setCustomModels] = useCustomModels([]),
      [latestSeenUpdate, setLatestSeenUpdate] = useLatestSeenUpdate(),
      [hiddenButtons, setHiddenButtons] = useHiddenButtons(ChatUtilitiesApi.defaultUnpinnedActions),
      [actionButtonsLabel, setActionButtonsLabel] = useActionButtonsLabel(true),
      [fontSize, setFontSize] = useFontSize("small"),
      [customSearchEngineID, setCustomSearchEngineID] = useCustomSearchEngineID(""),
      [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey(""),
      [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
      [pluginPresets, setPluginPresets] = usePluginPresets([]),
      [characterSettings, setCharacterSettings] = useCharacterSettings({}),
      [pinnedCharacterOrder, setPinnedCharacterOrder] = usePinnedCharacterOrder(null),
      [pinnedCharacterLayout, setPinnedCharacterLayout] = usePinnedCharacterLayout("list"),
      [promptSettings, setPromptSettings] = usePromptSettings({}),
      [userInstalledModelIDs, setUserInstalledModelIDs] = useUserInstalledModelIDs(ChatUtilitiesApi.suggestedModelIds),
      [extensionURLs, setExtensionURLs] = useExtensionURLs([]),
      [providerSettings, setProviderSettings] = useProviderSettings({}),
      [licenseKey, setLicenseKey] = useLicenseKey(""),
      [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage(false),
      [dismissedOnboarding, setDismissedOnboarding] = useDismissedOnboarding(false),
      [titleGenerationSettings, setTitleGenerationSettings] = useTitleGenerationSettings({
        prompt: ChatUtilitiesApi.chatTitlePrompt,
        model: ""
      }),
      [sideChatSettings, setSideChatSettings] = useSideChatSettings({
        model: ""
      }),
      [soundMode, setSoundMode] = useSoundMode(true),
      [reopenPreviousChat, setReopenPreviousChat] = useReopenPreviousChat(false),
      [autoArchiveOldChats, setAutoArchiveOldChats] = useAutoArchiveOldChats(""),
      [autoDeleteArchivedChats, setAutoDeleteArchivedChats] = useAutoDeleteArchivedChats(""),
      [customNumberMessagesToLoad, setCustomNumberMessagesToLoad] = useCustomNumberMessagesToLoad(ChatUtilitiesApi.VI),
      [sY, sW] = e$(ChatUtilitiesApi.FA),
      [sidebarColorHue, setSidebarColorHue] = useSidebarColorHue(ChatUtilitiesApi.zB),
      [compactSidebarLine, setCompactSidebarLine] = useCompactSidebarLine(false),
      [sidebarWidth, setSidebarWidth] = useSidebarWidth(""),
      [contentWidth, setContentWidth] = useContentWidth(ApplicationConstantsApi.j),
      [modelsSettings, setModelsSettings] = useModelsSettings({}),
      [dismissedNewModelIDs, setDismissedNewModelIDs] = useDismissedNewModelIDs([]),
      [modelPresets, setModelPresets] = useModelPresets([]),
      {
        exampleChats
      } = d || {},
      s9 = (0, React.useRef)(new EventEmitterAdapterApi.f()),
      re = (0, React.useMemo)(() => ({
        fontSize: {
          updater: setFontSize,
          section: "preferences",
          localStorageKey: "TM_useFontSize"
        },
        hiddenButtons: {
          updater: setHiddenButtons,
          section: "preferences",
          localStorageKey: "TM_useHiddenButtons"
        },
        actionButtonsLabel: {
          updater: setActionButtonsLabel,
          section: "preferences",
          localStorageKey: "TM_useActionButtonsLabel"
        },
        userProfiles: {
          updater: e => {
            let {
              userProfiles: t
            } = (0, ChatUtilitiesApi.qk)(e);
            setUserProfiles(t);
          },
          section: "profile",
          localStorageKey: "TM_useUserProfiles"
        },
        streaming: {
          updater: setStreaming,
          section: "preferences",
          localStorageKey: "TM_useStreaming"
        },
        automaticTitle: {
          updater: setAutomaticTitle,
          section: "preferences",
          localStorageKey: "TM_useAutomaticTitle"
        },
        titleGenerationSettings: {
          updater: setTitleGenerationSettings,
          section: "preferences",
          localStorageKey: "TM_useTitleGenerationSettings"
        },
        sideChatSettings: {
          updater: setSideChatSettings,
          section: "preferences",
          localStorageKey: "TM_useSideChatSettings"
        },
        suggestKeywords: {
          updater: setSuggestKeywords,
          section: "preferences",
          localStorageKey: "TM_useSuggestKeywords"
        },
        contextSummarySettings: {
          updater: setContextSummarySettings,
          section: "preferences",
          localStorageKey: "TM_useContextSummarySettings"
        },
        finalizeResponseSettings: {
          updater: setFinalizeResponseSettings,
          section: "preferences",
          localStorageKey: "TM_useFinalizeResponseSettings"
        },
        enableEnhancedRendering: {
          updater: setEnhancedRendering,
          section: "preferences",
          localStorageKey: "TM_useEnhancedRendering"
        },
        searchEngine: {
          updater: setSearchEngine,
          section: "preferences",
          localStorageKey: "TM_useSearchEngine"
        },
        defaultModel: {
          updater: setDefaultModel,
          section: "modelSettings",
          localStorageKey: "TM_useDefaultModel"
        },
        defaultSystemMessage: {
          updater: setDefaultSystemMessage,
          section: "modelSettings",
          localStorageKey: "TM_useDefaultSystemMessage"
        },
        defaultModelParameters: {
          updater: e => setDefaultModelParameters(t => ({
            ...t,
            ...e
          })),
          section: "modelSettings",
          localStorageKey: "TM_useDefaultModelParameters"
        },
        userInstalledModelIDs: {
          updater: setUserInstalledModelIDs,
          section: "modelSettings",
          localStorageKey: "TM_useUserInstalledModelIDs"
        },
        modelsSettings: {
          updater: e => setModelsSettings(t => ({
            ...t,
            ...e
          })),
          section: "modelSettings",
          localStorageKey: "TM_useModelsSettings"
        },
        dismissedNewModelIDs: {
          updater: setDismissedNewModelIDs,
          section: "modelSettings",
          localStorageKey: "TM_useDismissedNewModelIDs"
        },
        modelPresets: {
          updater: setModelPresets,
          section: "modelSettings",
          localStorageKey: "TM_useModelPresets"
        },
        keyboardShortcuts: {
          updater: setKeyboardShortcuts,
          section: "keyboardShortcuts",
          localStorageKey: "TM_useKeyboardShortcuts"
        },
        customModels: {
          updater: setCustomModels,
          section: "customModels",
          localStorageKey: "TM_useCustomModels"
        },
        latestSeenUpdate: {
          updater: setLatestSeenUpdate,
          section: "latestSeenUpdate",
          localStorageKey: "TM_useLatestSeenUpdate"
        },
        customSearchEngineID: {
          updater: setCustomSearchEngineID,
          section: "pluginSettings",
          localStorageKey: "TM_useCustomSearchEngineID"
        },
        customSearchAPIKey: {
          updater: setCustomSearchAPIKey,
          section: "pluginSettings",
          localStorageKey: "TM_useCustomSearchAPIKey"
        },
        userPluginSettings: {
          updater: e => setUserPluginSettings(t => ({
            ...t,
            ...e
          })),
          section: "pluginSettings",
          localStorageKey: "TM_useUserPluginSettings"
        },
        pluginPresets: {
          updater: setPluginPresets,
          section: "pluginSettings",
          localStorageKey: "TM_usePluginPresets"
        },
        characterSettings: {
          updater: e => setCharacterSettings(t => ({
            ...t,
            ...e
          })),
          section: "characters",
          localStorageKey: "TM_useCharacterSettings"
        },
        pinnedCharacterOrder: {
          updater: setPinnedCharacterOrder,
          section: "characters",
          localStorageKey: "TM_usePinnedCharacterOrder"
        },
        pinnedCharacterLayout: {
          updater: setPinnedCharacterLayout,
          section: "characters",
          localStorageKey: "TM_usePinnedCharacterLayout"
        },
        promptSettings: {
          updater: e => setPromptSettings(t => ({
            ...t,
            ...e
          })),
          section: "prompts",
          localStorageKey: "TM_usePromptSettings"
        },
        extensionURLs: {
          updater: setExtensionURLs,
          section: "preferences",
          localStorageKey: "TM_useExtensionURLs"
        },
        providerSettings: {
          updater: setProviderSettings,
          section: "apiKeys",
          localStorageKey: "TM_useProviderSettings"
        },
        licenseKey: {
          updater: e => {
            e && setLicenseKey(e);
          },
          section: "apiKeys",
          localStorageKey: "TM_useLicenseKey"
        },
        sentFirstMessage: {
          updater: setSentFirstMessage,
          section: "preferences",
          localStorageKey: "TM_useSentFirstMessage"
        },
        dismissedOnboarding: {
          updater: setDismissedOnboarding,
          section: "preferences",
          localStorageKey: "TM_useDismissedOnboarding"
        },
        soundMode: {
          updater: setSoundMode,
          section: "preferences",
          localStorageKey: "TM_useSoundMode"
        },
        reopenPreviousChat: {
          updater: setReopenPreviousChat,
          section: "preferences",
          localStorageKey: "TM_useReopenPreviousChat"
        },
        autoArchiveOldChats: {
          updater: setAutoArchiveOldChats,
          section: "preferences",
          localStorageKey: "TM_useAutoArchiveOldChats"
        },
        autoDeleteArchivedChats: {
          updater: setAutoDeleteArchivedChats,
          section: "preferences",
          localStorageKey: "TM_useAutoDeleteArchivedChats"
        },
        customNumberMessagesToLoad: {
          updater: setCustomNumberMessagesToLoad,
          section: "preferences",
          localStorageKey: "TM_useCustomNumberMessagesToLoad"
        },
        queueDelaySeconds: {
          updater: sW,
          section: "preferences",
          localStorageKey: "TM_useQueueDelaySeconds"
        },
        sidebarColorHue: {
          updater: setSidebarColorHue,
          section: "preferences",
          localStorageKey: "TM_useSidebarColorHue"
        },
        compactSidebarLine: {
          updater: setCompactSidebarLine,
          section: "preferences",
          localStorageKey: "TM_useCompactSidebarLine"
        },
        sidebarWidth: {
          updater: setSidebarWidth,
          section: "preferences",
          localStorageKey: "TM_useSidebarWidth"
        },
        contentWidth: {
          updater: setContentWidth,
          section: "preferences",
          localStorageKey: "TM_useContentWidth"
        },
        userMCPConnections: {
          updater: tI,
          section: "pluginSettings",
          indexDBStorageKey: "TM_useUserMCPConnections"
        },
        memorySettings: {
          updater: setMemorySettings,
          section: "preferences",
          localStorageKey: "TM_useMemorySettings"
        }
      }), [setTitleGenerationSettings, setSideChatSettings, setFontSize, setHiddenButtons, setActionButtonsLabel, setUserProfiles, setStreaming, setAutomaticTitle, setSuggestKeywords, setContextSummarySettings, setFinalizeResponseSettings, setEnhancedRendering, setSearchEngine, setDefaultModel, setDefaultSystemMessage, setDefaultModelParameters, setKeyboardShortcuts, setCustomModels, setLatestSeenUpdate, setCustomSearchEngineID, setCustomSearchAPIKey, setUserPluginSettings, setCharacterSettings, setPinnedCharacterOrder, setPinnedCharacterLayout, setPromptSettings, setExtensionURLs, setProviderSettings, setLicenseKey, setSentFirstMessage, setDismissedOnboarding, setSoundMode, setReopenPreviousChat, setAutoArchiveOldChats, setAutoDeleteArchivedChats, setCustomNumberMessagesToLoad, sW, setSidebarColorHue, setCompactSidebarLine, setSidebarWidth, setContentWidth, tI, setPluginPresets, setMemorySettings, setModelsSettings, setUserInstalledModelIDs, setDismissedNewModelIDs, setModelPresets]),
      rt = ({
        key
      }) => {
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
              [s]: true
            };
            return;
          }
          setStateUpdateHistory(e => ({
            ...e,
            [s]: new Date().toISOString()
          })), rs();
        }
      };
    (0, SyncResponseParserSection2.f)("local-storage", rt), (0, React.useEffect)(() => {
      let e = e => {
        rt({
          key: e.detail.name
        });
      };
      return window.addEventListener("async-storage-updated", e), () => {
        window.removeEventListener("async-storage-updated", e);
      };
    }, []), (0, React.useEffect)(() => () => {
      clearTimeout(t_.current);
    }, []);
    let rs = (0, React.useCallback)(({
        debounceMs = 3e3
      } = {}) => {
        JsCookie.f.get("typingmindcloud_token") && (t_.current && clearTimeout(t_.current), t_.current = setTimeout(() => {
          handleSyncQueueRefRerunRequestedRef({
            syncQueueRef: tv,
            rerunRequestedRef: tP,
            runSync: () => window.__SYNC_WITH_LATEST_VALUES(),
            onSettled: ({
              rerunRequested
            }) => {
              if (tK.current) {
                setStateUpdateHistory(e => {
                  let t = Object.keys(tK.current).reduce((e, t) => ({
                    ...e,
                    [t]: new Date().toISOString()
                  }), e);
                  return tK.current = null, t;
                }), rs();
                return;
              }
              rerunRequested && rs();
            }
          }) || console.debug("Sync already in progress, will run again after it");
        }, debounceMs || 3e3), ts("scheduled"));
      }, [setStateUpdateHistory]),
      rr = (0, React.useCallback)(async () => {
        let e,
          t = 0,
          s = 0,
          o = "";
        try {
          let l = (0, ChatUtilitiesApi.tryParseJson)((0, StorageApi.o)().getItem("TM_useFolderList")) || [],
            i = [];
          await ChatStorageSection17.T.scanAllLocalBlobs(async e => {
            i.push(e);
          });
          let d = new AsyncPriorityQueueApi.f({
              concurrency: 2
            }),
            c = 1 / 0,
            p = false;
          d.on("error", e => {
            console.error("upload queue error:", e), SentryBrowser.y(e);
          }), i.forEach(r => {
            d.add(async () => {
              try {
                let localBlobID = r.localBlobID;
                if ("blob_source_draft" === r.source || "blob_source_skill" === r.source && r.plugin?.skill?.sync?.blobID) return;
                let o = await (0, ChatStorageSection8.W)(localBlobID);
                if (!o) return;
                let i = new File([o], r.metadata?.name || `file_${localBlobID}`, {
                  type: o.type
                });
                if (!i.size) return void console.warn("Found empty file, skip upload", r.metadata);
                t += 1;
                let d = i.size >= c;
                if (p || d) return;
                let {
                  blobURL,
                  error,
                  errorMessage,
                  blobID
                } = await (0, ChatUtilitiesApi.uploadChatFile)({
                  file: i
                });
                if (errorMessage) {
                  if ("storage_limit_exceeded" === error ? c = Math.min(c, i.size) : "upload_rate_limited" === error && (p = true), error) throw new e7(errorMessage);
                  throw new e8("Unexpected upload error: " + errorMessage);
                }
                if (s += 1, "blob_source_chat" === r.source) {
                  let t = r.chat.id || r.chat.chatID;
                  await ChatStorageSection17.T.bulkUpdateChatFields({
                    [t]: s => {
                      let a = {
                        ...s
                      };
                      if (!(0, ChatStorageSection6.o)({
                        chat: a,
                        localBlobID,
                        blobPath: r.path,
                        duplicateBlobPath: r.duplicatePath,
                        blobID,
                        blobURL
                      })) throw new e7(`Content not found for the blob source in plugin data, blobID: ${localBlobID}, chatID: ${t} `);
                      return a.syncedAt = null, a;
                    }
                  }), "attachmentRegistry" === r.path[0] && s9.current?.emit("syncChatAttachmentRegistryUpdated", t);
                } else if ("blob_source_agent" === r.source) {
                  let agent = r.agent,
                    s = (agent.trainingFiles || []).find(t => t.metadata?.localBlobID === localBlobID);
                  if (!s) throw new e7("Training file not found for the blob source: " + localBlobID);
                  s.metadata.localBlobID = void 0, s.sync = {
                    at: new Date(),
                    blobID,
                    url: blobURL
                  }, agent.syncedAt = null, await ChatStorageSection17.T.bulkUpdateAgents({
                    [agent.id]: agent
                  });
                } else if ("blob_source_project" === r.source) {
                  let t = l.find(e => e.id === r.project?.id),
                    s = (t?.settings?.files || []).find(t => t.metadata?.localBlobID === localBlobID);
                  if (!s) throw new e7("File not found for the blob source: " + localBlobID);
                  s.metadata.localBlobID = void 0, s.sync = {
                    at: new Date(),
                    blobID,
                    url: blobURL
                  }, t.syncedAt = null, t.updatedAt = new Date(), setFolderList(l);
                } else if ("blob_source_skill" === r.source) {
                  let t = r.plugin?.uuid,
                    s = r.plugin?.skill;
                  if (!t || !s || s.localBlobID !== localBlobID) throw new e7(`Skill resource bundle not found for blob: ${localBlobID}`);
                  await ChatStorageSection17.T.bulkUpdateInstalledPlugins({
                    [t]: {
                      skill: {
                        ...s,
                        sync: {
                          at: new Date(),
                          blobID,
                          url: blobURL
                        }
                      },
                      syncedAt: null
                    }
                  });
                } else throw SentryBrowser.y(Error("Unhandled blob source during sync upload"), {
                  extra: {
                    source: r.source,
                    localBlobID,
                    blobLocationDescription: r.blobLocationDescription
                  }
                }), new e7(`Unsupported blob source "${r.source}" — blob was uploaded but not linked.`);
              } catch (error) {
                e = error, o = r.blobLocationDescription, error instanceof e7 || (console.error("upload blob error", error), SentryBrowser.y(error, {
                  extra: {
                    source: "upload-blob-error"
                  }
                }));
              }
            });
          }), await d.onIdle();
        } catch (error) {
          console.error("general upload blob error", error), e = error;
        }
        return {
          pending: t - s,
          total: t,
          uploaded: s,
          error: e,
          blobLocationDescription: o
        };
      }, [setFolderList]),
      ra = (0, React.useCallback)(async (e, {
        resync = false,
        lastSyncBySections
      } = {}) => {
        let r,
          a = JsCookie.f.get("typingmindcloud_token");
        if (!a) return;
        try {
          r = (0, ToolboxSection4.f)(a);
        } catch (error) {
          console.error("Failed to parse token", error), SentryBrowser.y(error, {
            extra: {
              source: "sync-decode-token",
              partsCount: a.split(".").length
            }
          });
          return;
        }
        ts("started"), s9.current?.emit("syncStarted");
        let p = (0, SyncResponseParserSection3.D)({
            onProgress: e => s9.current?.emit("syncProgress", e)
          }),
          S = 0 === new Date(e).getTime(),
          b = {
            ...ChatUtilitiesApi.defaultExportSelections,
            ...syncSettingsEnabledMap
          };
        try {
          let a, o;
          x(true), N("");
          let m = null,
            A = (0, ChatUtilitiesApi.Ol)(syncStats || {});
          b.attachments && !A && (m = await rr());
          try {
            a = await (0, ChatUtilitiesApi.SH)({
              resync,
              settingsEnabledMap: b,
              lastSyncAt: e,
              userSettings: re,
              lastSyncBySections,
              checkIsExampleChat: e => (exampleChats?.length ? exampleChats : ExampleChatDataApi.default.chats).map(e => e.chatID).includes(e),
              skipAPIKeys: d?.managed && !d?.allowGuests && !d?.allowUserAPIKey,
              skipChatUploads: A
            });
          } catch (error) {
            console.error("fail to get sync data", error), SentryBrowser.y(error, {
              extra: {
                source: "sync-get-dataerror"
              }
            }), N(LinguiCore.f._({
              id: "rl6b8I"
            })), ts("error");
            return;
          }
          resync && (await W());
          let T = await handleChatsEpoch({
            chats: a.chats || [],
            epoch: syncStats?.apis?.chatPatch,
            resync
          });
          a.chats && (a = {
            ...a,
            ...T.requestFields
          }), a.supportsUploadAck = true, a.supportsSubscriptionsEndpoint = true, S && (a.includeChatsToDownload = true), ta(e => ({
            unsyncedChats: e.unsyncedChats,
            pendingChangesCount: a.changesCount,
            blobUploadStatus: m
          }));
          let P = d?.maxSyncPayloadSize || 4e6,
            E = syncStats?.apis?.gzipUpload && "u" > typeof CompressionStream,
            U = syncStats?.apis?.gzipSyncBuffer && "u" > typeof CompressionStream,
            K = e => new Response(new Blob([e]).stream().pipeThrough(new CompressionStream("gzip"))).blob(),
            F = async e => E ? K(e) : e;
          async function D() {
            let e = JSON.stringify({
                chats: a.chats,
                folders: a.folders,
                userPrompts: a.userPrompts,
                userCharacters: a.userCharacters,
                plugins: a.plugins,
                userMemories: a.userMemories
              }),
              t = U ? new File([await K(e)], "buffer-data.json.gz", {
                type: "application/gzip"
              }) : new File([e], "buffer-data.json", {
                type: "application/json"
              }),
              {
                blobKey,
                error,
                errorMessage
              } = await (0, ChatUtilitiesApi.uploadChatFile)({
                file: t,
                saveToUser: false,
                temporary: true
              });
            if (errorMessage) if (error) throw new e7(errorMessage);else throw new e8("Unexpected error: " + errorMessage);
            return "BLOB_BUFFER/" + blobKey;
          }
          let R = await F(JSON.stringify({
            allData: a,
            lastSyncAt: e
          }));
          if (o = R, ("string" == typeof o ? o.length : o.size) > P) {
            if (a.chatPatches?.length) {
              var I;
              let t;
              t = (I = T).uploads.map(e => ({
                ...e,
                patch: null,
                messageHashes: void 0,
                baseUploadsSinceFull: 0
              })), T = {
                ...I,
                uploads: t,
                requestFields: handleUploadsPatchesEnabled({
                  uploads: t,
                  patchesEnabled: I.patchesEnabled
                })
              }, a = {
                ...a,
                ...T.requestFields
              }, R = await F(JSON.stringify({
                allData: a,
                lastSyncAt: e
              }));
            }
            try {
              let t = await D();
              R = await F(JSON.stringify({
                allData: {
                  ...a,
                  chats: [],
                  folders: [],
                  userPrompts: [],
                  userCharacters: [],
                  plugins: [],
                  userMemories: []
                },
                syncBufferID: t,
                lastSyncAt: e
              }));
            } catch (error) {
              if (error instanceof e7) {
                N(error.message), ts("error"), setSyncInitiatedOnDevice(true), x(false);
                return;
              }
              console.error("failed to send buffer", error), SentryBrowser.y(error, {
                extra: {
                  source: "sync-send-buffer",
                  userID: r?.user?.id
                }
              });
            }
          }
          let O = await (0, ToolboxSection2.f)({
            path: "/api/sync-v2/sync",
            init: {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token"),
                ...(E ? {
                  [ApplicationConstantsApi.z]: "gzip",
                  "Content-Encoding": "gzip"
                } : {})
              },
              body: R
            }
          });
          if (O.status >= 400) {
            let e;
            if (503 === O.status) {
              N("Sorry, cloud sync is temporarily disabled. We will resume cloud sync service as soon as possible. Sorry for the inconvenience."), ts("error"), setSyncInitiatedOnDevice(true), x(false);
              return;
            }
            try {
              e = await O.clone().json();
            } catch (error) {
              try {
                let e = await O.clone().text();
                console.error("failed to parse json, text=", e), SentryBrowser.y(Error("Sync Response Error"), {
                  extra: {
                    source: "sync-error-response",
                    responseText: e,
                    userID: r?.user?.id
                  }
                });
              } catch (e) {
                console.error("failed to parse response as text", e);
              }
            }
            if (e?.code === "session_revoked_delete_all_data") {
              JsCookie.f.remove("org_token"), JsCookie.f.remove("typingmindcloud_token"), window.localStorage.clear(), await (0, ChatUtilitiesApi.ff)(), window.alert("Your session has expired. Please log in again."), window.location.reload();
              return;
            }
            413 === O.status || e?.error === "sync_payload_too_large" ? N(i18n._(J)) : N(e?.userMessage || i18n._(G)), ts("error"), setSyncInitiatedOnDevice(true), x(false), e?.syncStats && setSyncStats({
              ...e.syncStats,
              lastSyncAt: syncStats?.lastSyncAt,
              lastSyncBySections: syncStats?.lastSyncBySections
            });
            return;
          }
          if (!O.ok) {
            N(i18n._(G)), ts("error"), setSyncInitiatedOnDevice(true), x(false);
            return;
          }
          let L = await (0, SyncResponseParserApi.f)(O, {
            onItem: p.onItemReceived
          });
          if (!L.lastSyncAt) {
            console.error("lastSyncAt is missing, probably due to interupted request", L), N("Sync request is interrupted, please try again."), ts("error"), setSyncInitiatedOnDevice(true), x(false);
            return;
          }
          for (let [e, t, s] of [["deletedChatIDs", "TM_useDeletedChatIDs", setDeletedChatIDs], ["deletedFolderIDs", "TM_useDeletedFolderIDs", setDeletedFolderIDs], ["deletedPromptIDs", "TM_useDeletedPromptIDs", setDeletedPromptIDs], ["deletedCharacterIDs", "TM_useDeletedCharacterIDs", setDeletedCharacterIDs], ["deletedPluginIDs", "TM_useDeletedPluginIDs", setDeletedPluginIDs], ["deletedMemoryIDs", "TM_useDeletedMemoryIDs", setDeletedMemoryIDs]]) {
            let r = a[e];
            r?.length && s(() => Lodash.default.difference((0, ChatUtilitiesApi.tryParseJson)((0, StorageApi.o)().getItem(t)) || [], r));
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
              checksumServerDiff
            } = L,
            el = new Map([...[...(a.failedChatIDs || []), ...(L.failedChatIDs || [])].map(e => [e, "save_failed"]), ...[...(a.ignoredChatIDs || []), ...(L.ignoredChatIDs || [])].map(e => [e, "too_large"])]),
            ei = new Map((updatedChats || []).map(e => [e.data?.chatID || e.data?.id, e])),
            ed = new Set(processedChatIDs || []),
            eu = new Set(L.retryChatIDs || []),
            ec = [],
            ep = T.uploads.map(e => e.chat),
            ef = new Set(q({
              chatUploads: T,
              ackedChatIDs: ed,
              retryChatIDs: eu
            }));
          for (let e of ep) {
            let t = e.chatID || e.id,
              s = ei.get(t);
            !(s?.deletedAt || ed.has(t) || ef.has(t)) && (ec.push(t), el.has(t) || eu.has(t) || el.set(t, "save_failed"));
          }
          for (let [e, t] of ei) t.deletedAt && el.delete(e);
          let ey = new Set([...el.keys(), ...eu, ...ef]);
          if (ec.length && (console.warn("Some chats were not processed by the server during sync.", ec), SentryBrowser2.f.count("unprocessed_chats_sync", ec.length)), newToken && JsCookie.f.set("typingmindcloud_token", newToken, {
            expires: 180,
            sameSite: "lax",
            secure: true
          }), p.onSavingStarted({
            chatsCount: updatedChats?.length || 0
          }), await handleEpochUpdatedChats({
            epoch: L.apis?.chatPatch,
            updatedChats
          }), updatedChats && updatedChats.length) {
            let e,
              t = updatedChats.map(e => ({
                ...e.data,
                deletedAt: e.deletedAt
              }));
            await Promise.all((e = async e => {
              let t = "CHAT_" + e.chatID;
              if (e.deletedAt) return void (await (0, StorageApi.T)().del(t));
              if (ey.has(e.chatID || e.id)) return;
              let s = await (0, StorageApi.T)().get(t);
              if (!s) return void (await (0, StorageApi.T)().set(t, e));
              let r = null === s.syncedAt;
              r && (void 0 === s.folderID && void 0 !== e.folderID && (s.folderID = e.folderID), e.tokenUsage = (0, ChatUtilitiesApi.w0)(e.tokenUsage), s.tokenUsage = (0, ChatUtilitiesApi.w0)(s.tokenUsage));
              let a = (({
                  remoteChat,
                  localChat
                }) => {
                  let s = null === localChat.syncedAt,
                    r = s ? localChat : remoteChat,
                    a = s ? remoteChat : localChat,
                    n = {
                      ...r
                    };
                  if (!s) {
                    let {
                      resolvedMessages
                    } = handleRemoteMessagesLocalMessages({
                      remoteMessages: remoteChat.messages || [],
                      localMessages: localChat.messages || [],
                      deletedMessageUUIDs: remoteChat.syncMetadata?.deletedMessageUUIDs || [],
                      deletedResponseIDs: remoteChat.syncMetadata?.deletedResponseIDs || []
                    });
                    n.messages = resolvedMessages;
                  }
                  let o = new Set([...(r.syncMetadata?.deletedAttachmentIDs || []), ...(a.syncMetadata?.deletedAttachmentIDs || [])]);
                  if (r.attachmentRegistry || a.attachmentRegistry) {
                    let e = {
                      ...a.attachmentRegistry
                    };
                    for (let [t, s] of Object.entries(r.attachmentRegistry || {})) (!e[t]?.sync || s.sync) && (e[t] = s);
                    for (let t of o) delete e[t];
                    n.attachmentRegistry = e;
                  }
                  return o.size && (n.syncMetadata = {
                    ...r.syncMetadata,
                    deletedAttachmentIDs: [...o].slice(-100)
                  }), n;
                })({
                  remoteChat: e,
                  localChat: s
                }),
                {
                  equal
                } = e6(e, a);
              equal || e5(e, a).catch(console.error), await (0, StorageApi.T)().set(t, {
                ...a,
                syncedAt: equal ? e.syncedAt : null
              }), r || s9.current?.emit("syncChatUpdated", e.id);
            }, t.map(t => (0, ChatStorageSection17.d)(t.chatID, () => e(t)))).map(e => e.then(p.onChatSaved)));
          }
          let eg = ep.filter(e => ed.has(e.chatID || e.id) && !ey.has(e.chatID || e.id) && !ei.has(e.chatID || e.id));
          eg.length && (await ChatStorageSection17.T.bulkUpdateChatFields(Object.fromEntries(eg.map(e => [e.chatID || e.id, t => {
            let {
              equal
            } = e6(e, t);
            return equal ? {
              syncedAt: L.lastSyncAt
            } : {
              syncedAt: null
            };
          }]))));
          let {
            droppedBasesDeleted
          } = await handleChatUploadsAckedChatIDs({
            chatUploads: T,
            ackedChatIDs: ed,
            retryChatIDs: eu,
            resync
          });
          if (updatedFolders && updatedFolders.length) {
            let e = (0, ChatUtilitiesApi.tryParseJson)((0, StorageApi.o)().getItem("TM_useFolderList")) || [],
              t = [...updatedFolders.map(e => ({
                ...e.data,
                deletedAt: e.deletedAt
              })), ...e],
              s = (0, ChatUtilitiesApi.tryParseJson)((0, StorageApi.o)().getItem("TM_useDeletedFolderIDs")) || [],
              r = t.filter((e, t, s) => t === s.findIndex(t => t.id === e.id)).filter(e => !e.deletedAt).filter(e => -1 === s.indexOf(e.id)).map(e => ({
                ...e,
                chatIDs: void 0
              }));
            r.sort((e, t) => e.order - t.order), setFolderList(r);
          }
          if (updatedPrompts && updatedPrompts.length && (await to(e => [...updatedPrompts.map(e => ({
            ...e.data,
            deletedAt: e.deletedAt
          })), ...e].filter((e, t, s) => t === s.findIndex(t => t.id === e.id)).filter(e => !e.deletedAt).filter(e => -1 === deletedPromptIDs.indexOf(e.id)))), updatedCharacters && updatedCharacters.length && (await tu(e => [...updatedCharacters.map(e => ({
            ...e.data,
            deletedAt: e.deletedAt
          })), ...e].filter((e, t, s) => t === s.findIndex(t => t.id === e.id)).filter(e => !e.deletedAt).filter(e => -1 === deletedCharacterIDs.indexOf(e.id)))), updatedPlugins && updatedPlugins.length && (await tM(e => [...updatedPlugins.map(e => ({
            ...e.data,
            deletedAt: e.deletedAt
          })), ...e].filter((e, t, s) => t === s.findIndex(t => t.uuid === e.uuid)).filter(e => !e.deletedAt).filter(e => -1 === deletedPluginIDs.indexOf(e.uuid)))), updatedMemories && updatedMemories.length && (await setUserMemories(e => {
            let t = Array.isArray(e) ? e : [];
            return [...updatedMemories.map(e => ({
              ...e.data,
              deletedAt: e.deletedAt
            })), ...t].filter((e, t, s) => t === s.findIndex(t => t.id === e.id)).filter(e => !e.deletedAt).filter(e => -1 === deletedMemoryIDs.indexOf(e.id));
          })), updatedUserSettings) {
            let e = ({
                providerID,
                updates
              }) => {
                setProviderSettings((s = {}) => ({
                  ...s,
                  [providerID]: {
                    ...(s?.[providerID] || {}),
                    ...updates
                  }
                }));
              },
              t = {
                temperature: e => {
                  tU.current.defaultModelParameters = true, setDefaultModelParameters(t => ({
                    ...t,
                    temperature: e
                  }));
                },
                presencePenalty: e => {
                  tU.current.defaultModelParameters = true, setDefaultModelParameters(t => ({
                    ...t,
                    presencePenalty: e
                  }));
                },
                frequencyPenalty: e => {
                  tU.current.defaultModelParameters = true, setDefaultModelParameters(t => ({
                    ...t,
                    frequencyPenalty: e
                  }));
                },
                topP: e => {
                  tU.current.defaultModelParameters = true, setDefaultModelParameters(t => ({
                    ...t,
                    topP: e
                  }));
                },
                topK: e => {
                  tU.current.defaultModelParameters = true, setDefaultModelParameters(t => ({
                    ...t,
                    topK: e
                  }));
                },
                maxTokens: e => {
                  tU.current.defaultModelParameters = true, setDefaultModelParameters(t => ({
                    ...t,
                    maxTokens: e
                  }));
                },
                safetySettings: e => {
                  tU.current.defaultModelParameters = true, setDefaultModelParameters(t => ({
                    ...t,
                    safetySettings: e
                  }));
                },
                promptCachingEnabled: e => {
                  tU.current.defaultModelParameters = true, setDefaultModelParameters(t => ({
                    ...t,
                    promptCachingEnabled: e
                  }));
                },
                reasoningEffort: e => {
                  tU.current.defaultModelParameters = true, setDefaultModelParameters(t => ({
                    ...t,
                    reasoningEffort: e
                  }));
                },
                contextLimit: e => {
                  tU.current.defaultModelParameters = true, setDefaultModelParameters(t => ({
                    ...t,
                    contextLimit: e
                  }));
                },
                openAIAPIKey: t => {
                  tU.current.providerSettings = true, e({
                    providerID: "openai",
                    updates: {
                      apiKey: t
                    }
                  });
                },
                openAIOrgID: t => {
                  tU.current.providerSettings = true, e({
                    providerID: "openai",
                    updates: {
                      openAIOrgID: t
                    }
                  });
                },
                currentCompletionEndpoint: t => {
                  tU.current.providerSettings = true, e({
                    providerID: "openai",
                    updates: {
                      endpoint: t
                    }
                  });
                },
                anthropicAPIKey: t => {
                  tU.current.providerSettings = true, e({
                    providerID: "anthropic",
                    updates: {
                      apiKey: t
                    }
                  });
                },
                currentAnthropicEndpoint: t => {
                  tU.current.providerSettings = true, e({
                    providerID: "anthropic",
                    updates: {
                      endpoint: t
                    }
                  });
                },
                geminiAPIKey: t => {
                  tU.current.providerSettings = true, e({
                    providerID: "google",
                    updates: {
                      apiKey: t
                    }
                  });
                },
                modelIDsOrder: e => {
                  Array.isArray(e) && (tU.current.userInstalledModelIDs = true, setUserInstalledModelIDs(t => [...t].sort((t, s) => (e.indexOf(t) + 1 || 1e4) - (e.indexOf(s) + 1 || 1e4))));
                },
                hiddenModelIDs: e => {
                  Array.isArray(e) && (tU.current.userInstalledModelIDs = true, setUserInstalledModelIDs(t => {
                    let s = new Set(t);
                    return e.forEach(e => s.delete(e)), Array.from(s);
                  }));
                }
              };
            Object.keys(updatedUserSettings).forEach(e => {
              let s = re[e]?.updater || t[e] || function () {
                console.error("Updater for this setting not found", e, updatedUserSettings);
              };
              t[e] && SentryBrowser2.f.count("legacy_sync_updater_" + e, 1), b[re[e]?.section] && (tU.current[e] = true, s(updatedUserSettings[e]));
            }), setStateUpdateHistory(e => {
              let t = {
                ...e
              };
              return Object.keys(updatedUserSettings).forEach(e => {
                t[e] = updatedHistory[e];
              }), t;
            });
          }
          let em = Array.from(el, ([e, t]) => ({
            chatID: e,
            reason: t
          }));
          resync && ey.size && (await ChatStorageSection17.T.bulkUpdateChatFields(Object.fromEntries(Array.from(ey, e => [e, {
            syncedAt: null
          }])))), ta(e => ({
            unsyncedChats: Lodash.default.isEqual(e.unsyncedChats, em) ? e.unsyncedChats : em,
            blobUploadStatus: m
          })), setSyncStats({
            lastSyncAt: L.lastSyncAt,
            totalUsageBytes: L.totalUsageBytes,
            totalKBUsageBytes: L.totalKBUsageBytes,
            limitUsageBytes: L.limitUsageBytes,
            isPaid: L.isPaid,
            apis: L.apis,
            storageBreakdown: L.storageBreakdown,
            lastSyncBySections: ChatUtilitiesApi.V.reduce((e, t) => ({
              ...e,
              [t]: b[t] ? syncStats?.lastSyncAt : syncStats?.lastSyncBySections ? syncStats?.lastSyncBySections[t] : null
            }), {})
          }), p.onFinished(), ts("ready"), setSyncInitiatedOnDevice(true);
          let eS = A && !(0, ChatUtilitiesApi.Ol)(L),
            ew = ef.size > 0 && droppedBasesDeleted;
          (eS || ew) && rs();
          let eb = !!updatedChats?.length || eg.length > 0;
          setTimeout(() => {
            s9.current?.emit("syncCompleted", {
              chatsChanged: eb
            });
          }, 100);
          let eM = (updatedFolders?.length || 0) + (updatedPrompts?.length || 0) + (updatedChats?.length || 0) + (updatedCharacters?.length || 0) + (updatedPlugins?.length || 0) + (updatedMemories?.length || 0);
          if (0 === eM && 0 === a.changesCount && false === checksumMatched && checksumServerDiff) {
            console.debug("Inconsistent server/client data detected!", checksumServerDiff);
            let e = await (0, ChatUtilitiesApi.ic)(checksumServerDiff.missing);
            for (let t of (console.debug("server missing items", e), e)) "chat" === t.type ? await ChatStorageSection17.T.bulkUpdateChatFields({
              [t.id]: {
                syncedAt: null
              }
            }) : "folder" === t.type ? setFolderList(e => e.map(e => e.id === t.id ? {
              ...e,
              syncedAt: null
            } : e)) : "prompt" === t.type ? await to(e => e.map(e => e.id === t.id ? {
              ...e,
              syncedAt: null
            } : e)) : "character" === t.type ? await tu(e => e.map(e => e.id === t.id ? {
              ...e,
              syncedAt: null
            } : e)) : "plugin" === t.type ? await tM(e => e.map(e => e.uuid === t.id ? {
              ...e,
              syncedAt: null
            } : e)) : "memory" === t.type && (await setUserMemories(e => (Array.isArray(e) ? e : []).map(e => e.id === t.id ? {
              ...e,
              syncedAt: null
            } : e)));
          }
        } catch (error) {
          if (error instanceof e7) {
            N(error.message), ts("error"), setSyncInitiatedOnDevice(true), x(false);
            return;
          }
          console.error("sync error", error), SentryBrowser.y(error, {
            extra: {
              source: "sync-error",
              userID: r?.user?.id
            }
          }), N(LinguiCore.f._({
            id: "cNnfG2"
          })), ts("error");
        }
        x(false);
      }, [setSyncStats, setFolderList, setDeletedFolderIDs, setDeletedChatIDs, tM, setDeletedPluginIDs, setDeletedMemoryIDs, tu, to, d, N, ts, ta, setSyncInitiatedOnDevice, x, setDeletedCharacterIDs, setDeletedPromptIDs, setStateUpdateHistory, setUserMemories, re, deletedPluginIDs, deletedMemoryIDs, deletedCharacterIDs, deletedPromptIDs, i18n, exampleChats, syncStats, syncSettingsEnabledMap, rr, setDefaultModelParameters, setUserInstalledModelIDs, setProviderSettings, rs]),
      rn = (0, React.useCallback)(() => handleSyncQueueRefRerunRequestedRef({
        syncQueueRef: tv,
        rerunRequestedRef: tP,
        runSync: () => ra(new Date(0), {
          resync: true
        }),
        onSettled: ({
          rerunRequested
        }) => {
          console.debug("Resync finished"), rerunRequested && rs();
        },
        startEvenIfRunning: true
      }), [ra, rs]),
      ro = (0, React.useCallback)(() => ra(syncStats?.lastSyncAt || new Date(0), {
        lastSyncBySections: syncStats?.lastSyncBySections
      }), [syncStats, ra]),
      rl = (0, React.useCallback)(async () => {
        setFontSize("small"), setHiddenButtons(ChatUtilitiesApi.defaultUnpinnedActions), setActionButtonsLabel(true), setUserProfiles([]), setStreaming(true), setAutomaticTitle(true), setTitleGenerationSettings({
          prompt: ChatUtilitiesApi.chatTitlePrompt,
          model: ""
        }), setSideChatSettings({
          model: ""
        }), setSuggestKeywords(true), setContextSummarySettings({
          enabled: true,
          prompt: ApplicationConstantsApi.J
        }), setFinalizeResponseSettings({
          prompt: ApplicationConstantsApi.h
        }), setMemorySettings(MemoryCommandRuntimeSection5.l), setUserMemories([]), setDeletedMemoryIDs([]), setSearchEngine("google"), setDefaultModel(ChatUtilitiesApi.defaultModelId), setDefaultSystemMessage(ChatUtilitiesApi.defaultSystemPrompt), setUserInstalledModelIDs(ChatUtilitiesApi.suggestedModelIds), setModelsSettings({}), setDismissedNewModelIDs([]), setModelPresets([]), setKeyboardShortcuts(ChatUtilitiesApi.keyboardShortcuts), setCustomModels([]), setLatestSeenUpdate(null), setCustomSearchEngineID(""), setCustomSearchAPIKey(""), setUserPluginSettings({}), setCharacterSettings({}), setPinnedCharacterOrder(null), setPinnedCharacterLayout("list"), setPromptSettings({}), setExtensionURLs([]), setProviderSettings({}), setLicenseKey(""), setSentFirstMessage(false), setDismissedOnboarding(false), setSoundMode(true), setReopenPreviousChat(false), setAutoArchiveOldChats(""), setAutoDeleteArchivedChats(""), setCustomNumberMessagesToLoad(ChatUtilitiesApi.VI), sW(ChatUtilitiesApi.FA), setSidebarColorHue(ChatUtilitiesApi.zB), setCompactSidebarLine(false), setSidebarWidth(""), setContentWidth(ApplicationConstantsApi.j), tI([]), setDefaultModelParameters(ChatUtilitiesApi.defaultModelParameters);
      }, [setFontSize, setHiddenButtons, setActionButtonsLabel, setUserProfiles, setStreaming, setAutomaticTitle, setTitleGenerationSettings, setSideChatSettings, setSuggestKeywords, setContextSummarySettings, setFinalizeResponseSettings, setMemorySettings, setUserMemories, setDeletedMemoryIDs, setSearchEngine, setDefaultModel, setDefaultSystemMessage, setDefaultModelParameters, setUserInstalledModelIDs, setModelsSettings, setDismissedNewModelIDs, setModelPresets, setKeyboardShortcuts, setCustomModels, setLatestSeenUpdate, setCustomSearchEngineID, setCustomSearchAPIKey, setUserPluginSettings, setCharacterSettings, setPinnedCharacterOrder, setPinnedCharacterLayout, setPromptSettings, setExtensionURLs, setProviderSettings, setLicenseKey, setSentFirstMessage, setDismissedOnboarding, setSoundMode, setReopenPreviousChat, setAutoArchiveOldChats, setAutoDeleteArchivedChats, setCustomNumberMessagesToLoad, sW, setSidebarColorHue, setCompactSidebarLine, setSidebarWidth, setContentWidth, tI]);
    (0, React.useEffect)(() => {
      window.__SYNC_WITH_LATEST_VALUES = ro;
    }, [ro]);
    let ri = (0, React.useMemo)(() => ({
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
      resetUserSettings: rl
    }), [F, z, syncStats, setSyncStats, ro, rn, rs, tt, tr, lastVerifiedToken, s9, rl]);
    return <V.Provider value={ri}>{children}</V.Provider>;
  },
  S: () => (0, React.useContext)(V)
};
export { SessionApi, SessionSection1 };
export { ChatStorageSection5, N, handleUploadsPatchesEnabled, ChatStorageSection17, q };
