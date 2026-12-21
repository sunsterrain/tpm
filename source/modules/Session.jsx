import "react/jsx-runtime";
import { f as EventEmitterAdapter_f } from "./state/EventEmitterAdapter.jsx";
import { f as AsyncPriorityQueue_f } from "./state/AsyncPriorityQueue.jsx";
import { W as ChatStorage_W } from "./ChatStorage.jsx";
import { T as ChatStorage_T, d as ChatStorage_d } from "./ChatStorage.jsx";
import { ToolboxSection4 as ToolboxSection4Import } from "./Toolbox.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import * as Lodash from "lodash";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
import { captureException, metrics } from "@sentry/browser";
import * as React from "react";
import { createSerialQueue, keyboardShortcuts as ChatUtilities_keyboardShortcuts, defaultModelId, defaultSystemPrompt, defaultUnpinnedActions, suggestedModelIds, chatTitlePrompt, VI as ChatUtilities_VI, FA as ChatUtilities_FA, zB as ChatUtilities_zB, qk as ChatUtilities_qk, tryParseJson, uploadChatFile, defaultExportSelections, exceedsStorageAllowance, buildSyncChangeSet, ff as ChatUtilities_ff, w0 as ChatUtilities_w0, V as ChatUtilities_V, collectMatchingResourceIds, defaultModelParameters } from "./ChatUtilities.jsx";
import { J as ApplicationConstants_J, ApplicationConstants_h, ApplicationConstants_j, ApplicationConstants_z } from "./state/ApplicationConstants.jsx";
import { f as SyncResponseParser_f } from "./state/SyncResponseParser.jsx";
import { handlePathInit2 } from "./Toolbox.jsx";
import { SyncResponseParser_D } from "./state/SyncResponseParser.jsx";
import { LocalState_f } from "./LocalState.jsx";
import { Storage_T, Storage_o } from "./Storage.jsx";
import { SyncResponseParserSection2 as SyncResponseParserSection2Import } from "./state/SyncResponseParser.jsx";
import JsCookieJsCookie from "js-cookie";
import { useLingui } from "@lingui/react";
import { SyncResponseParser_f as SyncResponseParser_SyncResponseParser_f } from "./state/SyncResponseParser.jsx";
import { UserCharactersHook_f } from "./agents/UserCharactersHook.jsx";
import { InstalledPluginsHook_f } from "./plugins/InstalledPluginsHook.jsx";
import ExampleChatData from "./data/ExampleChatData.jsx";
import { ChatStorage_o } from "./ChatStorage.jsx";
import { ServerHostConfigContext_H } from "./state/ServerHostConfigContext.jsx";
import { UserMcpConnectionsHook_f } from "./plugins/UserMcpConnectionsHook.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "./agents/MemoryCommandRuntime.jsx";
import { MemoryCommandRuntime_u, MemoryCommandRuntime_l } from "./agents/MemoryCommandRuntime.jsx";
import { $ as MemoryCommandRuntime_$ } from "./agents/MemoryCommandRuntime.jsx";
import { DefaultModelParametersHook_f } from "./providers/DefaultModelParametersHook.jsx";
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
let R = (e = MemoryCommandRuntime_u) => {
  let [t, s] = React.useState(e),
    [r, a] = React.useState(false);
  React.useEffect(() => {
    let e = () => x(async () => {
      let e = await Storage_T().get(B);
      s(Array.isArray(e) ? e : MemoryCommandRuntime_u), a(true);
    });
    return e(), window.addEventListener(F, e), () => {
      window.removeEventListener(F, e);
    };
  }, []);
  let n = React.useCallback(e => x(async () => {
      let t = await Storage_T().get(B),
        r = Array.isArray(t) ? t : MemoryCommandRuntime_u,
        a = "function" == typeof e ? e(r) : e;
      s(a), await Storage_T().set(B, a), window.dispatchEvent(new Event(F));
    }), []),
    o = React.useCallback(() => x(async () => {
      let e = await Storage_T().get(B);
      return Array.isArray(e) ? e : MemoryCommandRuntime_u;
    }), []),
    l = React.useCallback(({
      entity,
      entityID
    }) => {
      let r = Array.isArray(t) ? t : MemoryCommandRuntime_u;
      return MemoryCommandRuntime_$({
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
    await ChatStorage_T.deleteAllSyncBases();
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
let useSyncStats = LocalState_f("useSyncStats");
let useFolderList = LocalState_f("useFolderList");
let useDeletedFolderIDs = LocalState_f("useDeletedFolderIDs");
let useDeletedChatIDs = LocalState_f("useDeletedChatIDs");
let useDeletedPromptIDs = LocalState_f("useDeletedPromptIDs");
let useDeletedCharacterIDs = LocalState_f("useDeletedCharacterIDs");
let useLastVerifiedToken = LocalState_f("useLastVerifiedToken");
let useSyncSettingsEnabledMap = LocalState_f("useSyncSettingsEnabledMap");
let useStateUpdateHistory = LocalState_f("useStateUpdateHistory");
let useDeletedPluginIDs = LocalState_f("useDeletedPluginIDs");
let useDeletedMemoryIDs = LocalState_f("useDeletedMemoryIDs");
let useKeyboardShortcuts = LocalState_f("useKeyboardShortcuts");
let useDefaultModel = LocalState_f("useDefaultModel");
let useDefaultSystemMessage = LocalState_f("useDefaultSystemMessage");
let useStreaming = LocalState_f("useStreaming");
let useAutomaticTitle = LocalState_f("useAutomaticTitle");
let useSuggestKeywords = LocalState_f("useSuggestKeywords");
let useContextSummarySettings = LocalState_f("useContextSummarySettings");
let useFinalizeResponseSettings = LocalState_f("useFinalizeResponseSettings");
let useEnhancedRendering = LocalState_f("useEnhancedRendering");
let useSearchEngine = LocalState_f("useSearchEngine");
let useUserProfiles = LocalState_f("useUserProfiles");
let useCustomModels = LocalState_f("useCustomModels");
let useLatestSeenUpdate = LocalState_f("useLatestSeenUpdate");
let useHiddenButtons = LocalState_f("useHiddenButtons");
let useActionButtonsLabel = LocalState_f("useActionButtonsLabel");
let useFontSize = LocalState_f("useFontSize");
let useCustomSearchEngineID = LocalState_f("useCustomSearchEngineID");
let useCustomSearchAPIKey = LocalState_f("useCustomSearchAPIKey");
let useUserPluginSettings = LocalState_f("useUserPluginSettings");
let usePluginPresets = LocalState_f("usePluginPresets");
let useCharacterSettings = LocalState_f("useCharacterSettings");
let usePinnedCharacterOrder = LocalState_f("usePinnedCharacterOrder");
let usePinnedCharacterLayout = LocalState_f("usePinnedCharacterLayout");
let usePromptSettings = LocalState_f("usePromptSettings");
let useExtensionURLs = LocalState_f("useExtensionURLs");
let useProviderSettings = LocalState_f("useProviderSettings");
let useSyncInitiatedOnDevice = LocalState_f("useSyncInitiatedOnDevice");
let useLicenseKey = LocalState_f("useLicenseKey");
let useSentFirstMessage = LocalState_f("useSentFirstMessage");
let useDismissedOnboarding = LocalState_f("useDismissedOnboarding");
let useTitleGenerationSettings = LocalState_f("useTitleGenerationSettings");
let useSideChatSettings = LocalState_f("useSideChatSettings");
let useSoundMode = LocalState_f("useSoundMode");
let useReopenPreviousChat = LocalState_f("useReopenPreviousChat");
let useAutoArchiveOldChats = LocalState_f("useAutoArchiveOldChats");
let useAutoDeleteArchivedChats = LocalState_f("useAutoDeleteArchivedChats");
let useCustomNumberMessagesToLoad = LocalState_f("useCustomNumberMessagesToLoad");
let e$ = LocalState_f("useQueueDelaySeconds");
let useSidebarColorHue = LocalState_f("useSidebarColorHue");
let useCompactSidebarLine = LocalState_f("useCompactSidebarLine");
let useSidebarWidth = LocalState_f("useSidebarWidth");
let useContentWidth = LocalState_f("useContentWidth");
let useModelsSettings = LocalState_f("useModelsSettings");
let useUserInstalledModelIDs = LocalState_f("useUserInstalledModelIDs");
let useDismissedNewModelIDs = LocalState_f("useDismissedNewModelIDs");
let useModelPresets = LocalState_f("useModelPresets");
let useMemorySettings = LocalState_f("useMemorySettings");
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
function Session_U({
  children
}) {
  let d = ServerHostConfigContext_H(),
    [syncInitiatedOnDevice, setSyncInitiatedOnDevice] = useSyncInitiatedOnDevice(false),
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
    [td, tu] = UserCharactersHook_f(null),
    [deletedCharacterIDs, setDeletedCharacterIDs] = useDeletedCharacterIDs([]),
    [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null),
    [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({}),
    [deletedPluginIDs, setDeletedPluginIDs] = useDeletedPluginIDs([]),
    [deletedMemoryIDs, setDeletedMemoryIDs] = useDeletedMemoryIDs([]),
    [tb, tM] = InstalledPluginsHook_f(null),
    [tD, tI] = UserMcpConnectionsHook_f(),
    {
      setUserMemories
    } = R(MemoryCommandRuntime_u),
    [memorySettings, setMemorySettings] = useMemorySettings(MemoryCommandRuntime_l),
    t_ = React.useRef(null),
    tv = React.useRef(null),
    tP = React.useRef(false),
    {
      i18n
    } = useLingui(),
    tU = React.useRef({}),
    tK = React.useRef(null),
    [keyboardShortcuts, setKeyboardShortcuts] = useKeyboardShortcuts(ChatUtilities_keyboardShortcuts),
    [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId),
    [defaultSystemMessage, setDefaultSystemMessage] = useDefaultSystemMessage(defaultSystemPrompt),
    {
      setDefaultModelParameters
    } = DefaultModelParametersHook_f(),
    [streaming, setStreaming] = useStreaming(true),
    [automaticTitle, setAutomaticTitle] = useAutomaticTitle(true),
    [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true),
    [contextSummarySettings, setContextSummarySettings] = useContextSummarySettings({
      enabled: true,
      prompt: ApplicationConstants_J
    }),
    [finalizeResponseSettings, setFinalizeResponseSettings] = useFinalizeResponseSettings({
      prompt: ApplicationConstants_h
    }),
    [enhancedRendering, setEnhancedRendering] = useEnhancedRendering(true),
    [searchEngine, setSearchEngine] = useSearchEngine("google"),
    [userProfiles, setUserProfiles] = useUserProfiles([]),
    [stateUpdateHistory, setStateUpdateHistory] = useStateUpdateHistory({}),
    [customModels, setCustomModels] = useCustomModels([]),
    [latestSeenUpdate, setLatestSeenUpdate] = useLatestSeenUpdate(),
    [hiddenButtons, setHiddenButtons] = useHiddenButtons(defaultUnpinnedActions),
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
    [userInstalledModelIDs, setUserInstalledModelIDs] = useUserInstalledModelIDs(suggestedModelIds),
    [extensionURLs, setExtensionURLs] = useExtensionURLs([]),
    [providerSettings, setProviderSettings] = useProviderSettings({}),
    [licenseKey, setLicenseKey] = useLicenseKey(""),
    [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage(false),
    [dismissedOnboarding, setDismissedOnboarding] = useDismissedOnboarding(false),
    [titleGenerationSettings, setTitleGenerationSettings] = useTitleGenerationSettings({
      prompt: chatTitlePrompt,
      model: ""
    }),
    [sideChatSettings, setSideChatSettings] = useSideChatSettings({
      model: ""
    }),
    [soundMode, setSoundMode] = useSoundMode(true),
    [reopenPreviousChat, setReopenPreviousChat] = useReopenPreviousChat(false),
    [autoArchiveOldChats, setAutoArchiveOldChats] = useAutoArchiveOldChats(""),
    [autoDeleteArchivedChats, setAutoDeleteArchivedChats] = useAutoDeleteArchivedChats(""),
    [customNumberMessagesToLoad, setCustomNumberMessagesToLoad] = useCustomNumberMessagesToLoad(ChatUtilities_VI),
    [sY, sW] = e$(ChatUtilities_FA),
    [sidebarColorHue, setSidebarColorHue] = useSidebarColorHue(ChatUtilities_zB),
    [compactSidebarLine, setCompactSidebarLine] = useCompactSidebarLine(false),
    [sidebarWidth, setSidebarWidth] = useSidebarWidth(""),
    [contentWidth, setContentWidth] = useContentWidth(ApplicationConstants_j),
    [modelsSettings, setModelsSettings] = useModelsSettings({}),
    [dismissedNewModelIDs, setDismissedNewModelIDs] = useDismissedNewModelIDs([]),
    [modelPresets, setModelPresets] = useModelPresets([]),
    {
      exampleChats
    } = d || {},
    s9 = React.useRef(new EventEmitterAdapter_f()),
    re = React.useMemo(() => ({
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
          } = ChatUtilities_qk(e);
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
  (0, SyncResponseParserSection2.f)("local-storage", rt), React.useEffect(() => {
    let e = e => {
      rt({
        key: e.detail.name
      });
    };
    return window.addEventListener("async-storage-updated", e), () => {
      window.removeEventListener("async-storage-updated", e);
    };
  }, []), React.useEffect(() => () => {
    clearTimeout(t_.current);
  }, []);
  let rs = React.useCallback(({
      debounceMs = 3e3
    } = {}) => {
      JsCookieJsCookie.get("typingmindcloud_token") && (t_.current && clearTimeout(t_.current), t_.current = setTimeout(() => {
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
    rr = React.useCallback(async () => {
      let e,
        t = 0,
        s = 0,
        o = "";
      try {
        let l = tryParseJson(Storage_o().getItem("TM_useFolderList")) || [],
          i = [];
        await ChatStorage_T.scanAllLocalBlobs(async e => {
          i.push(e);
        });
        let d = new AsyncPriorityQueue_f({
            concurrency: 2
          }),
          c = 1 / 0,
          p = false;
        d.on("error", e => {
          console.error("upload queue error:", e), captureException(e);
        }), i.forEach(r => {
          d.add(async () => {
            try {
              let localBlobID = r.localBlobID;
              if ("blob_source_draft" === r.source || "blob_source_skill" === r.source && r.plugin?.skill?.sync?.blobID) return;
              let o = await ChatStorage_W(localBlobID);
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
              } = await uploadChatFile({
                file: i
              });
              if (errorMessage) {
                if ("storage_limit_exceeded" === error ? c = Math.min(c, i.size) : "upload_rate_limited" === error && (p = true), error) throw new e7(errorMessage);
                throw new e8("Unexpected upload error: " + errorMessage);
              }
              if (s += 1, "blob_source_chat" === r.source) {
                let t = r.chat.id || r.chat.chatID;
                await ChatStorage_T.bulkUpdateChatFields({
                  [t]: s => {
                    let a = {
                      ...s
                    };
                    if (!ChatStorage_o({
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
                }, agent.syncedAt = null, await ChatStorage_T.bulkUpdateAgents({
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
                await ChatStorage_T.bulkUpdateInstalledPlugins({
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
              } else throw captureException(Error("Unhandled blob source during sync upload"), {
                extra: {
                  source: r.source,
                  localBlobID,
                  blobLocationDescription: r.blobLocationDescription
                }
              }), new e7(`Unsupported blob source "${r.source}" — blob was uploaded but not linked.`);
            } catch (error) {
              e = error, o = r.blobLocationDescription, error instanceof e7 || (console.error("upload blob error", error), captureException(error, {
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
    ra = React.useCallback(async (e, {
      resync = false,
      lastSyncBySections
    } = {}) => {
      let r,
        a = JsCookieJsCookie.get("typingmindcloud_token");
      if (!a) return;
      try {
        r = (0, ToolboxSection4.f)(a);
      } catch (error) {
        console.error("Failed to parse token", error), captureException(error, {
          extra: {
            source: "sync-decode-token",
            partsCount: a.split(".").length
          }
        });
        return;
      }
      ts("started"), s9.current?.emit("syncStarted");
      let p = SyncResponseParser_D({
          onProgress: e => s9.current?.emit("syncProgress", e)
        }),
        S = 0 === new Date(e).getTime(),
        b = {
          ...defaultExportSelections,
          ...syncSettingsEnabledMap
        };
      try {
        let a, o;
        x(true), N("");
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
            checkIsExampleChat: e => (exampleChats?.length ? exampleChats : ExampleChatData.chats).map(e => e.chatID).includes(e),
            skipAPIKeys: d?.managed && !d?.allowGuests && !d?.allowUserAPIKey,
            skipChatUploads: A
          });
        } catch (error) {
          console.error("fail to get sync data", error), captureException(error, {
            extra: {
              source: "sync-get-dataerror"
            }
          }), N(CoreI18n._({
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
            } = await uploadChatFile({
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
            console.error("failed to send buffer", error), captureException(error, {
              extra: {
                source: "sync-send-buffer",
                userID: r?.user?.id
              }
            });
          }
        }
        let O = await handlePathInit2({
          path: "/api/sync-v2/sync",
          init: {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
              ...(E ? {
                [ApplicationConstants_z]: "gzip",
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
              console.error("failed to parse json, text=", e), captureException(Error("Sync Response Error"), {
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
            JsCookieJsCookie.remove("org_token"), JsCookieJsCookie.remove("typingmindcloud_token"), window.localStorage.clear(), await ChatUtilities_ff(), window.alert("Your session has expired. Please log in again."), window.location.reload();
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
        let L = await SyncResponseParser_f(O, {
          onItem: p.onItemReceived
        });
        if (!L.lastSyncAt) {
          console.error("lastSyncAt is missing, probably due to interupted request", L), N("Sync request is interrupted, please try again."), ts("error"), setSyncInitiatedOnDevice(true), x(false);
          return;
        }
        for (let [e, t, s] of [["deletedChatIDs", "TM_useDeletedChatIDs", setDeletedChatIDs], ["deletedFolderIDs", "TM_useDeletedFolderIDs", setDeletedFolderIDs], ["deletedPromptIDs", "TM_useDeletedPromptIDs", setDeletedPromptIDs], ["deletedCharacterIDs", "TM_useDeletedCharacterIDs", setDeletedCharacterIDs], ["deletedPluginIDs", "TM_useDeletedPluginIDs", setDeletedPluginIDs], ["deletedMemoryIDs", "TM_useDeletedMemoryIDs", setDeletedMemoryIDs]]) {
          let r = a[e];
          r?.length && s(() => Lodash.default.difference(tryParseJson(Storage_o().getItem(t)) || [], r));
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
        if (ec.length && (console.warn("Some chats were not processed by the server during sync.", ec), metrics.count("unprocessed_chats_sync", ec.length)), newToken && JsCookieJsCookie.set("typingmindcloud_token", newToken, {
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
            if (e.deletedAt) return void (await Storage_T().del(t));
            if (ey.has(e.chatID || e.id)) return;
            let s = await Storage_T().get(t);
            if (!s) return void (await Storage_T().set(t, e));
            let r = null === s.syncedAt;
            r && (void 0 === s.folderID && void 0 !== e.folderID && (s.folderID = e.folderID), e.tokenUsage = ChatUtilities_w0(e.tokenUsage), s.tokenUsage = ChatUtilities_w0(s.tokenUsage));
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
            equal || e5(e, a).catch(console.error), await Storage_T().set(t, {
              ...a,
              syncedAt: equal ? e.syncedAt : null
            }), r || s9.current?.emit("syncChatUpdated", e.id);
          }, t.map(t => ChatStorage_d(t.chatID, () => e(t)))).map(e => e.then(p.onChatSaved)));
        }
        let eg = ep.filter(e => ed.has(e.chatID || e.id) && !ey.has(e.chatID || e.id) && !ei.has(e.chatID || e.id));
        eg.length && (await ChatStorage_T.bulkUpdateChatFields(Object.fromEntries(eg.map(e => [e.chatID || e.id, t => {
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
          let e = tryParseJson(Storage_o().getItem("TM_useFolderList")) || [],
            t = [...updatedFolders.map(e => ({
              ...e.data,
              deletedAt: e.deletedAt
            })), ...e],
            s = tryParseJson(Storage_o().getItem("TM_useDeletedFolderIDs")) || [],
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
            t[e] && metrics.count("legacy_sync_updater_" + e, 1), b[re[e]?.section] && (tU.current[e] = true, s(updatedUserSettings[e]));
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
        resync && ey.size && (await ChatStorage_T.bulkUpdateChatFields(Object.fromEntries(Array.from(ey, e => [e, {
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
          lastSyncBySections: ChatUtilities_V.reduce((e, t) => ({
            ...e,
            [t]: b[t] ? syncStats?.lastSyncAt : syncStats?.lastSyncBySections ? syncStats?.lastSyncBySections[t] : null
          }), {})
        }), p.onFinished(), ts("ready"), setSyncInitiatedOnDevice(true);
        let eS = A && !exceedsStorageAllowance(L),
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
          let e = await collectMatchingResourceIds(checksumServerDiff.missing);
          for (let t of (console.debug("server missing items", e), e)) "chat" === t.type ? await ChatStorage_T.bulkUpdateChatFields({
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
        console.error("sync error", error), captureException(error, {
          extra: {
            source: "sync-error",
            userID: r?.user?.id
          }
        }), N(CoreI18n._({
          id: "cNnfG2"
        })), ts("error");
      }
      x(false);
    }, [setSyncStats, setFolderList, setDeletedFolderIDs, setDeletedChatIDs, tM, setDeletedPluginIDs, setDeletedMemoryIDs, tu, to, d, N, ts, ta, setSyncInitiatedOnDevice, x, setDeletedCharacterIDs, setDeletedPromptIDs, setStateUpdateHistory, setUserMemories, re, deletedPluginIDs, deletedMemoryIDs, deletedCharacterIDs, deletedPromptIDs, i18n, exampleChats, syncStats, syncSettingsEnabledMap, rr, setDefaultModelParameters, setUserInstalledModelIDs, setProviderSettings, rs]),
    rn = React.useCallback(() => handleSyncQueueRefRerunRequestedRef({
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
    ro = React.useCallback(() => ra(syncStats?.lastSyncAt || new Date(0), {
      lastSyncBySections: syncStats?.lastSyncBySections
    }), [syncStats, ra]),
    rl = React.useCallback(async () => {
      setFontSize("small"), setHiddenButtons(defaultUnpinnedActions), setActionButtonsLabel(true), setUserProfiles([]), setStreaming(true), setAutomaticTitle(true), setTitleGenerationSettings({
        prompt: chatTitlePrompt,
        model: ""
      }), setSideChatSettings({
        model: ""
      }), setSuggestKeywords(true), setContextSummarySettings({
        enabled: true,
        prompt: ApplicationConstants_J
      }), setFinalizeResponseSettings({
        prompt: ApplicationConstants_h
      }), setMemorySettings(MemoryCommandRuntime_l), setUserMemories([]), setDeletedMemoryIDs([]), setSearchEngine("google"), setDefaultModel(defaultModelId), setDefaultSystemMessage(defaultSystemPrompt), setUserInstalledModelIDs(suggestedModelIds), setModelsSettings({}), setDismissedNewModelIDs([]), setModelPresets([]), setKeyboardShortcuts(ChatUtilities_keyboardShortcuts), setCustomModels([]), setLatestSeenUpdate(null), setCustomSearchEngineID(""), setCustomSearchAPIKey(""), setUserPluginSettings({}), setCharacterSettings({}), setPinnedCharacterOrder(null), setPinnedCharacterLayout("list"), setPromptSettings({}), setExtensionURLs([]), setProviderSettings({}), setLicenseKey(""), setSentFirstMessage(false), setDismissedOnboarding(false), setSoundMode(true), setReopenPreviousChat(false), setAutoArchiveOldChats(""), setAutoDeleteArchivedChats(""), setCustomNumberMessagesToLoad(ChatUtilities_VI), sW(ChatUtilities_FA), setSidebarColorHue(ChatUtilities_zB), setCompactSidebarLine(false), setSidebarWidth(""), setContentWidth(ApplicationConstants_j), tI([]), setDefaultModelParameters(defaultModelParameters);
    }, [setFontSize, setHiddenButtons, setActionButtonsLabel, setUserProfiles, setStreaming, setAutomaticTitle, setTitleGenerationSettings, setSideChatSettings, setSuggestKeywords, setContextSummarySettings, setFinalizeResponseSettings, setMemorySettings, setUserMemories, setDeletedMemoryIDs, setSearchEngine, setDefaultModel, setDefaultSystemMessage, setDefaultModelParameters, setUserInstalledModelIDs, setModelsSettings, setDismissedNewModelIDs, setModelPresets, setKeyboardShortcuts, setCustomModels, setLatestSeenUpdate, setCustomSearchEngineID, setCustomSearchAPIKey, setUserPluginSettings, setCharacterSettings, setPinnedCharacterOrder, setPinnedCharacterLayout, setPromptSettings, setExtensionURLs, setProviderSettings, setLicenseKey, setSentFirstMessage, setDismissedOnboarding, setSoundMode, setReopenPreviousChat, setAutoArchiveOldChats, setAutoDeleteArchivedChats, setCustomNumberMessagesToLoad, sW, setSidebarColorHue, setCompactSidebarLine, setSidebarWidth, setContentWidth, tI]);
  React.useEffect(() => {
    window.__SYNC_WITH_LATEST_VALUES = ro;
  }, [ro]);
  let ri = React.useMemo(() => ({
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
}
const Session_S = () => React.useContext(V);
export { ChatStorageSection5, N, handleUploadsPatchesEnabled, q };
export { R as f };
export { Session_U, Session_S };
