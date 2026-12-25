import { useServerHostConfig } from "../../application/ServerHostConfigContext.jsx";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useStoredUserPrompts } from "./SyncResponseParser.js";
import { useUserCharacters } from "../../features/agents/useUserCharacters.js";
import { useInstalledPlugins } from "../../features/plugins/useInstalledPlugins.js";
import { useUserMcpConnections } from "../../features/plugins/useUserMcpConnections.js";
import {
  EMPTY_MEMORIES,
  DEFAULT_MEMORY_SETTINGS,
} from "../../features/agents/MemoryCommandRuntime.js";
import { useLingui } from "@lingui/react";
import { keyboardShortcuts as ChatUtilities_keyboardShortcuts } from "../../features/settings/settingsDefaults.js";
import {
  defaultModelId,
  suggestedModelIds,
} from "../../features/models/modelDefaults.js";
import {
  defaultSystemPrompt,
  chatTitlePrompt,
} from "../../features/chat/generation/prompts.js";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../../features/chat/history/chatList.js";
import { DEFAULT_QUEUE_DELAY_SECONDS } from "../../features/chat/generation/requestPreparation.js";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../shared/utils/colors.js";
import { defaultUnpinnedActions } from "../../features/chat/chatActions.jsx";
import { useDefaultModelParameterSettings } from "../../features/models/useDefaultModelParameterSettings.js";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
  DEFAULT_CONTENT_WIDTH,
} from "../../shared/constants/ApplicationConstants.js";
import EventEmitter from "eventemitter3";
import { sessionProviderMemo } from "./sessionProviderMemo.js";
import Cookies from "js-cookie";
import { startOrQueueSync } from "./startOrQueueSync.js";
import { uploadLocalBlobs } from "./uploadLocalBlobs.js";
import { sync } from "./sync.js";
import { resetUserSettings } from "./resetUserSettings.js";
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
  useDeletedCharacterIDs,
  useDeletedMemoryIDs,
  useMemorySettings,
  useCharacterSettings,
  usePinnedCharacterOrder,
  usePinnedCharacterLayout,
} from "../../features/agents/agentPreferences.js";
import {
  useLastVerifiedToken,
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
  useSyncInitiatedOnDevice,
  useSyncStats,
  useSyncSettingsEnabledMap,
} from "../../features/backup/syncPreferences.js";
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
  useFolderList,
  useDeletedFolderIDs,
  useDeletedChatIDs,
  useReopenPreviousChat,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
} from "../../features/chat/history/chatListPreferences.js";
import {
  useDeletedPromptIDs,
  usePromptSettings,
} from "../../features/prompts/promptPreferences.js";
import {
  useDeletedPluginIDs,
  useSearchEngine,
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  useUserPluginSettings,
  usePluginPresets,
} from "../../features/plugins/pluginPreferences.js";
import { SessionContext } from "./Session.js";
import { useUserMemories } from "./useUserMemories.js";
import { useEventListener } from "../storage/persistedState.js";

export function SessionProvider({ children }) {
  const serverHostConfig = useServerHostConfig();
  const [syncInitiatedOnDevice, setSyncInitiatedOnDevice] =
    useSyncInitiatedOnDevice(false);
  const [syncStats, setSyncStats] = useSyncStats(null);
  const [syncLoading, setSyncLoading] = useState(false);
  const [syncError, setSyncError] = useState(null);
  const [folderList, setFolderList] = useFolderList([]);
  const [deletedFolderIDs, setDeletedFolderIDs] = useDeletedFolderIDs([]);
  const [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]);
  const [syncStatus, setSyncStatus] = useState("init");
  const [syncDetails, setSyncDetails] = useState({});
  const [userPrompts, setUserPrompts] = useStoredUserPrompts([]);
  const [deletedPromptIDs, setDeletedPromptIDs] = useDeletedPromptIDs([]);
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const [deletedCharacterIDs, setDeletedCharacterIDs] = useDeletedCharacterIDs(
    [],
  );
  const [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null);
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const [deletedPluginIDs, setDeletedPluginIDs] = useDeletedPluginIDs([]);
  const [deletedMemoryIDs, setDeletedMemoryIDs] = useDeletedMemoryIDs([]);
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const [userMcpConnections, setUserMcpConnections] = useUserMcpConnections();
  const { setUserMemories } = useUserMemories(EMPTY_MEMORIES);
  const [memorySettings, setMemorySettings] = useMemorySettings(
    DEFAULT_MEMORY_SETTINGS,
  );
  const ref = useRef(null);
  const syncQueueRef = useRef(null);
  const rerunRequestedRef = useRef(false);
  const { i18n } = useLingui();
  const appliedRemoteSettingsRef = useRef({});
  const queuedSyncOptionsRef = useRef(null);
  const [keyboardShortcuts, setKeyboardShortcuts] = useKeyboardShortcuts(
    ChatUtilities_keyboardShortcuts,
  );
  const [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  const [defaultSystemMessage, setDefaultSystemMessage] =
    useDefaultSystemMessage(defaultSystemPrompt);
  const { setDefaultModelParameters } = useDefaultModelParameterSettings();
  const [streaming, setStreaming] = useStreaming(true);
  const [automaticTitle, setAutomaticTitle] = useAutomaticTitle(true);
  const [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true);
  const [contextSummarySettings, setContextSummarySettings] =
    useContextSummarySettings({
      enabled: true,
      prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
    });
  const [finalizeResponseSettings, setFinalizeResponseSettings] =
    useFinalizeResponseSettings({
      prompt: FINALIZE_RESPONSES_PROMPT,
    });
  const [enhancedRendering, setEnhancedRendering] = useEnhancedRendering(true);
  const [searchEngine, setSearchEngine] = useSearchEngine("google");
  const [userProfiles, setUserProfiles] = useUserProfiles([]);
  const [stateUpdateHistory, setStateUpdateHistory] = useStateUpdateHistory({});
  const [customModels, setCustomModels] = useCustomModels([]);
  const [latestSeenUpdate, setLatestSeenUpdate] = useLatestSeenUpdate();
  const [hiddenButtons, setHiddenButtons] = useHiddenButtons(
    defaultUnpinnedActions,
  );
  const [actionButtonsLabel, setActionButtonsLabel] =
    useActionButtonsLabel(true);
  const [fontSize, setFontSize] = useFontSize("small");
  const [customSearchEngineID, setCustomSearchEngineID] =
    useCustomSearchEngineID("");
  const [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey("");
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({});
  const [pluginPresets, setPluginPresets] = usePluginPresets([]);
  const [characterSettings, setCharacterSettings] = useCharacterSettings({});
  const [pinnedCharacterOrder, setPinnedCharacterOrder] =
    usePinnedCharacterOrder(null);
  const [pinnedCharacterLayout, setPinnedCharacterLayout] =
    usePinnedCharacterLayout("list");
  const [promptSettings, setPromptSettings] = usePromptSettings({});
  const [userInstalledModelIDs, setUserInstalledModelIDs] =
    useUserInstalledModelIDs(suggestedModelIds);
  const [extensionURLs, setExtensionURLs] = useExtensionURLs([]);
  const [providerSettings, setProviderSettings] = useProviderSettings({});
  const [licenseKey, setLicenseKey] = useLicenseKey("");
  const [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage(false);
  const [dismissedOnboarding, setDismissedOnboarding] =
    useDismissedOnboarding(false);
  const [titleGenerationSettings, setTitleGenerationSettings] =
    useTitleGenerationSettings({
      prompt: chatTitlePrompt,
      model: "",
    });
  const [sideChatSettings, setSideChatSettings] = useSideChatSettings({
    model: "",
  });
  const [soundMode, setSoundMode] = useSoundMode(true);
  const [reopenPreviousChat, setReopenPreviousChat] =
    useReopenPreviousChat(false);
  const [autoArchiveOldChats, setAutoArchiveOldChats] =
    useAutoArchiveOldChats("");
  const [autoDeleteArchivedChats, setAutoDeleteArchivedChats] =
    useAutoDeleteArchivedChats("");
  const [customNumberMessagesToLoad, setCustomNumberMessagesToLoad] =
    useCustomNumberMessagesToLoad(DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD);
  const [syncDelaySeconds, updater] = useQueueDelaySeconds(
    DEFAULT_QUEUE_DELAY_SECONDS,
  );
  const [sidebarColorHue, setSidebarColorHue] = useSidebarColorHue(
    DEFAULT_SIDEBAR_COLOR_HUE,
  );
  const [compactSidebarLine, setCompactSidebarLine] =
    useCompactSidebarLine(false);
  const [sidebarWidth, setSidebarWidth] = useSidebarWidth("");
  const [contentWidth, setContentWidth] = useContentWidth(
    DEFAULT_CONTENT_WIDTH,
  );
  const [modelsSettings, setModelsSettings] = useModelsSettings({});
  const [dismissedNewModelIDs, setDismissedNewModelIDs] =
    useDismissedNewModelIDs([]);
  const [modelPresets, setModelPresets] = useModelPresets([]);
  const { exampleChats } = serverHostConfig || {};
  const eventEmitterRef = useRef(new EventEmitter());
  const userSettings = useMemo(
    () =>
      sessionProviderMemo({
        updater,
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
      updater,
      setSidebarColorHue,
      setCompactSidebarLine,
      setSidebarWidth,
      setContentWidth,
      setUserMcpConnections,
      setPluginPresets,
      setMemorySettings,
      setModelsSettings,
      setUserInstalledModelIDs,
      setDismissedNewModelIDs,
      setModelPresets,
    ],
  );
  const event = ({ key }) => {
    const keyPart = key.split("TM_use")[1];
    const amount = keyPart ? keyPart[0].toLowerCase() + keyPart.slice(1) : "";
    if (appliedRemoteSettingsRef.current[amount]) {
      appliedRemoteSettingsRef.current[amount] = false;
      return;
    }
    if (userSettings[amount]) {
      if (syncQueueRef.current) {
        queuedSyncOptionsRef.current = {
          ...(queuedSyncOptionsRef.current || {}),
          [amount]: true,
        };
        return;
      }
      setStateUpdateHistory((previousStateUpdateHistory) => ({
        ...previousStateUpdateHistory,
        [amount]: new Date().toISOString(),
      }));
      scheduleSync();
    }
  };
  useEventListener("local-storage", event);
  useEffect(() => {
    const handleEvent = (customEvent) => {
      event({
        key: customEvent.detail.name,
      });
    };
    window.addEventListener("async-storage-updated", handleEvent);
    return () => {
      window.removeEventListener("async-storage-updated", handleEvent);
    };
  }, []);
  useEffect(
    () => () => {
      clearTimeout(ref.current);
    },
    [],
  );
  const scheduleSync = useCallback(
    ({ debounceMs = 3e3 } = {}) => {
      if (Cookies.get("typingmindcloud_token")) {
        if (ref.current) {
          clearTimeout(ref.current);
        }
        ref.current = setTimeout(() => {
          if (
            !startOrQueueSync({
              syncQueueRef,
              rerunRequestedRef,
              runSync: () => window.__SYNC_WITH_LATEST_VALUES(),
              onSettled: ({ rerunRequested }) => {
                if (queuedSyncOptionsRef.current) {
                  setStateUpdateHistory((previousStateUpdateHistory) => {
                    const total = Object.keys(
                      queuedSyncOptionsRef.current,
                    ).reduce(
                      (accumulator, item) => ({
                        ...accumulator,
                        [item]: new Date().toISOString(),
                      }),
                      previousStateUpdateHistory,
                    );
                    queuedSyncOptionsRef.current = null;
                    return total;
                  });
                  scheduleSync();
                  return;
                }
                if (rerunRequested) {
                  scheduleSync();
                }
              },
            })
          ) {
            console.debug("Sync already in progress, will run again after it");
          }
        }, debounceMs || 3e3);
        setSyncStatus("scheduled");
      }
    },
    [setStateUpdateHistory],
  );
  const handleUploadLocalBlobs = useCallback(
    () =>
      uploadLocalBlobs({
        eventEmitterRef,
        setFolderList,
      }),
    [setFolderList],
  );
  const sync2 = useCallback(
    (...args) =>
      sync(
        {
          setUserPrompts,
          scheduleSync,
          handleUploadLocalBlobs,
          setUserCharacters,
          setInstalledPlugins,
          deletedCharacterIDs,
          deletedMemoryIDs,
          deletedPluginIDs,
          deletedPromptIDs,
          exampleChats,
          i18n,
          appliedRemoteSettingsRef,
          eventEmitterRef,
          serverHostConfig,
          setDefaultModelParameters,
          setDeletedCharacterIDs,
          setDeletedChatIDs,
          setDeletedFolderIDs,
          setDeletedMemoryIDs,
          setDeletedPluginIDs,
          setDeletedPromptIDs,
          setSyncLoading,
          setFolderList,
          setProviderSettings,
          setRecord: setSyncDetails,
          setState: setSyncError,
          setStateUpdateHistory,
          setSyncInitiatedOnDevice,
          setSyncStats,
          setSyncStatus,
          setUserInstalledModelIDs,
          setUserMemories,
          syncSettingsEnabledMap,
          syncStats,
          userSettings,
        },
        ...args,
      ),
    [
      setSyncStats,
      setFolderList,
      setDeletedFolderIDs,
      setDeletedChatIDs,
      setInstalledPlugins,
      setDeletedPluginIDs,
      setDeletedMemoryIDs,
      setUserCharacters,
      setUserPrompts,
      serverHostConfig,
      setSyncError,
      setSyncStatus,
      setSyncDetails,
      setSyncInitiatedOnDevice,
      setSyncLoading,
      setDeletedCharacterIDs,
      setDeletedPromptIDs,
      setStateUpdateHistory,
      setUserMemories,
      userSettings,
      deletedPluginIDs,
      deletedMemoryIDs,
      deletedCharacterIDs,
      deletedPromptIDs,
      i18n,
      exampleChats,
      syncStats,
      syncSettingsEnabledMap,
      handleUploadLocalBlobs,
      setDefaultModelParameters,
      setUserInstalledModelIDs,
      setProviderSettings,
      scheduleSync,
    ],
  );
  const reSyncEverything = useCallback(
    () =>
      startOrQueueSync({
        syncQueueRef,
        rerunRequestedRef,
        runSync: () =>
          sync2(new Date(0), {
            resync: true,
          }),
        onSettled: ({ rerunRequested }) => {
          console.debug("Resync finished");
          if (rerunRequested) {
            scheduleSync();
          }
        },
        startEvenIfRunning: true,
      }),
    [sync2, scheduleSync],
  );
  const sync3 = useCallback(
    () =>
      sync2(syncStats?.lastSyncAt || new Date(0), {
        lastSyncBySections: syncStats?.lastSyncBySections,
      }),
    [syncStats, sync2],
  );
  const resetUserSettings2 = useCallback(
    () =>
      resetUserSettings({
        updater,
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
      updater,
      setSidebarColorHue,
      setCompactSidebarLine,
      setSidebarWidth,
      setContentWidth,
      setUserMcpConnections,
    ],
  );
  useEffect(() => {
    window.__SYNC_WITH_LATEST_VALUES = sync3;
  }, [sync3]);
  const sessionContextValue = useMemo(
    () => ({
      syncLoading,
      syncError,
      syncStats,
      setSyncStats,
      sync: sync3,
      reSyncEverything,
      scheduleSync,
      syncStatus,
      syncDetails,
      lastVerifiedToken,
      syncEventRef: eventEmitterRef,
      resetUserSettings: resetUserSettings2,
    }),
    [
      syncLoading,
      syncError,
      syncStats,
      setSyncStats,
      sync3,
      reSyncEverything,
      scheduleSync,
      syncStatus,
      syncDetails,
      lastVerifiedToken,
      eventEmitterRef,
      resetUserSettings2,
    ],
  );
  return (
    <SessionContext.Provider value={sessionContextValue}>
      {children}
    </SessionContext.Provider>
  );
}
