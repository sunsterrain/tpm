import { useServerHostConfig } from "../../state/ServerHostConfigContext.jsx";
import * as React from "react";
import { SyncResponseParser as SyncResponseParser_SyncResponseParser_f } from "../../state/SyncResponseParser.jsx";
import { UserCharactersHook } from "../../agents/UserCharactersHook.jsx";
import { InstalledPluginsHook } from "../../plugins/InstalledPluginsHook.jsx";
import { UserMcpConnectionsHook } from "../../plugins/UserMcpConnectionsHook.jsx";
import {
  EMPTY_MEMORIES,
  DEFAULT_MEMORY_SETTINGS,
} from "../../agents/MemoryCommandRuntime.jsx";
import { useLingui } from "@lingui/react";
import {
  keyboardShortcuts as ChatUtilities_keyboardShortcuts,
  defaultModelId,
  defaultSystemPrompt,
  defaultUnpinnedActions,
  suggestedModelIds,
  chatTitlePrompt,
  DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  DEFAULT_QUEUE_DELAY_SECONDS,
  DEFAULT_SIDEBAR_COLOR_HUE,
} from "../../ChatUtilities.jsx";
import { DefaultModelParametersHook } from "../../providers/DefaultModelParametersHook.jsx";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
  DEFAULT_CONTENT_WIDTH,
} from "../../state/ApplicationConstants.jsx";
import { EventEmitter } from "../../state/EventEmitterAdapter.jsx";
import { sessionProviderMemo } from "../../SessionHandlers/sessionProviderMemo.jsx";
import JsCookieJsCookie from "js-cookie";
import { handleSyncQueueRefRerunRequestedRef } from "../handleSyncQueueRefRerunRequestedRef.jsx";
import { sessionProviderCallback } from "../../SessionHandlers/sessionProviderCallback.jsx";
import { sessionProviderCallback2 } from "../../SessionHandlers/sessionProviderCallback2.jsx";
import { sessionProviderCallback3 } from "../../SessionHandlers/sessionProviderCallback3.jsx";
import {
  useSyncInitiatedOnDevice,
  useSyncStats,
  useFolderList,
  useDeletedFolderIDs,
  useDeletedChatIDs,
  useDeletedPromptIDs,
  useDeletedCharacterIDs,
  useLastVerifiedToken,
  useSyncSettingsEnabledMap,
  useDeletedPluginIDs,
  useDeletedMemoryIDs,
  useMemorySettings,
  useKeyboardShortcuts,
  useDefaultModel,
  useDefaultSystemMessage,
  useStreaming,
  useAutomaticTitle,
  useSuggestKeywords,
  useContextSummarySettings,
  useFinalizeResponseSettings,
  useEnhancedRendering,
  useSearchEngine,
  useUserProfiles,
  useStateUpdateHistory,
  useCustomModels,
  useLatestSeenUpdate,
  useHiddenButtons,
  useActionButtonsLabel,
  useFontSize,
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  useUserPluginSettings,
  usePluginPresets,
  useCharacterSettings,
  usePinnedCharacterOrder,
  usePinnedCharacterLayout,
  usePromptSettings,
  useUserInstalledModelIDs,
  useExtensionURLs,
  useProviderSettings,
  useLicenseKey,
  useSentFirstMessage,
  useDismissedOnboarding,
  useTitleGenerationSettings,
  useSideChatSettings,
  useSoundMode,
  useReopenPreviousChat,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
  useCustomNumberMessagesToLoad,
  callback3,
  useSidebarColorHue,
  useCompactSidebarLine,
  useSidebarWidth,
  useContentWidth,
  useModelsSettings,
  useDismissedNewModelIDs,
  useModelPresets,
  SyncResponseParserSection2,
  value7,
} from "../../Session.jsx";
import { useUserMemories } from "../hooks/useUserMemories.jsx";
export function SessionProvider({ children }) {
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
      () =>
        sessionProviderMemo({
          callback10,
          callback9,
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
          setDismissedNewModelIDs,
          setDismissedOnboarding,
          setEnhancedRendering,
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
          setPluginPresets,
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
          setUserPluginSettings,
          setUserProfiles,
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
    callback13 = React.useCallback(
      () =>
        sessionProviderCallback({
          ref6,
          setFolderList,
        }),
      [setFolderList],
    ),
    callback14 = React.useCallback(
      (...args) =>
        sessionProviderCallback2(
          {
            callback,
            callback12,
            callback13,
            callback7,
            callback8,
            deletedCharacterIDs,
            deletedMemoryIDs,
            deletedPluginIDs,
            deletedPromptIDs,
            exampleChats,
            i18n,
            ref4,
            ref6,
            serverHostConfig,
            setDefaultModelParameters,
            setDeletedCharacterIDs,
            setDeletedChatIDs,
            setDeletedFolderIDs,
            setDeletedMemoryIDs,
            setDeletedPluginIDs,
            setDeletedPromptIDs,
            setFlag,
            setFolderList,
            setProviderSettings,
            setRecord,
            setState,
            setStateUpdateHistory,
            setSyncInitiatedOnDevice,
            setSyncStats,
            setText3,
            setUserInstalledModelIDs,
            setUserMemories,
            syncSettingsEnabledMap,
            syncStats,
            value6,
          },
          ...args,
        ),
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
    value23 = React.useCallback(
      () =>
        sessionProviderCallback3({
          callback10,
          callback9,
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
        }),
      [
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
      ],
    );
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
