import { useServerHostConfig } from "../../state/ServerHostConfigContext.jsx";
import { useCallback, useMemo, useRef, useState } from "react";
import { createShortId } from "../../ChatUtilities.jsx";
import { chatStorage } from "../../ChatStorage.jsx";
import {
  chatControllers,
  useLastOpenedChatID,
  useReopenPreviousChat,
  useLicenseKey4,
  useDeletedChatIDs,
  useLastVerifiedToken,
  useDeletedMemoryIDs,
  useEnabledPluginsMap5,
  useActivatePlugins2,
  useChatUniqeTags2,
  useExtensionURLs,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
  useRemindBackupDone2,
  useSyncInitiatedOnDevice,
  useSentFirstMessage2,
} from "../../ChatPage.jsx";
import { useProviders } from "../../providers/ProviderSettingsHook.jsx";
import { useGenerator } from "../../ModelResponse.jsx";
import { useInstalledModels } from "../../providers/InstalledModelsHook.jsx";
import { useScreenWakeLock } from "../../state/ScreenWakeLockAndIcon.jsx";
import { useSession, useUserMemories } from "../../Session.jsx";
import { useRouter } from "next/router";
import { useExitIntent } from "use-exit-intent";
import { useTheme } from "../../Theme.jsx";
import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import { useUserCharacters } from "../../agents/UserCharactersHook.jsx";
import { useChatWorkspaceHandleNewChatRequestedResult } from "./useChatWorkspaceHandleNewChatRequestedResult.jsx";
import { useChatWorkspacePart } from "./useChatWorkspacePart.jsx";
import { useChatWorkspaceHandleExportChats } from "./useChatWorkspaceHandleExportChats.jsx";
export function useChatWorkspaceView() {
  const serverHostConfig = useServerHostConfig();
  const initialChatIdRef = useRef(createShortId());
  const chatStoreRef = useRef(chatStorage);
  const chatControllersRef = useRef(chatControllers);
  const getChatController = (chatController) =>
    chatControllersRef.current.has(chatController)
      ? chatControllersRef.current
      : chatStoreRef.current;
  const requiresManagedProvider =
    serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
  const { hasValidActiveProvider } = useProviders();
  const { createGenerator } = useGenerator();
  const { getModelInfo } = useInstalledModels();
  const [chatWorkspaceViewFlag, setChatWorkspaceViewFlag] = useState(false);
  const [text, setText] = useState("");
  const [lastOpenedChatID, setLastOpenedChatID] = useLastOpenedChatID();
  const [reopenPreviousChat] = useReopenPreviousChat(false);
  const [chatID, setChatID] = useState(initialChatIdRef.current);
  const [chats, setChats] = useState([]);
  const [licenseKey, setLicenseKey] = useLicenseKey4("");
  const [licenseVerified, setLicenseVerified] = useState(
    (!!serverHostConfig.managed && !!serverHostConfig.licenseToken) || null,
  );
  const [chatWorkspaceViewFlag2, setChatWorkspaceViewFlag2] = useState(false);
  const [chatWorkspaceViewFlag3, setChatWorkspaceViewFlag3] = useState(false);
  const [chatWorkspaceViewFlag4, setChatWorkspaceViewFlag4] = useState(false);
  const [chatWorkspaceViewFlag5, setChatWorkspaceViewFlag5] = useState(false);
  const [initialType, setInitialType] = useState(null);
  const [count, setCount] = useState(0);
  const [chatWorkspaceViewFlag6, setChatWorkspaceViewFlag6] = useState(false);
  const [lastLicenseReminderAt, setLastLicenseReminderAt] = useState(0);
  const [hostConfig, setHostConfig] = useState(
    serverHostConfig || {
      hosted: false,
    },
  );
  const [showNotification, setShowNotification] = useState(false);
  const [licensePayload, setLicensePayload] = useState(null);
  const [licenseError, setLicenseError] = useState(null);
  const [chatWorkspaceViewFlag7, setChatWorkspaceViewFlag7] = useState(false);
  const [data, setData] = useState(null);
  const [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]);
  const [defaultEdittingIndex, setDefaultEdittingIndex] = useState(-1);
  const [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null);
  const [chatWorkspaceViewFlag8, setChatWorkspaceViewFlag8] = useState(false);
  const [chatWorkspaceViewFlag9, setChatWorkspaceViewFlag9] = useState(false);
  const [globalLoading, setGlobalLoading] = useState({});
  useScreenWakeLock(Object.keys(globalLoading).length > 0);
  const [chatWorkspaceViewFlag10, setChatWorkspaceViewFlag10] = useState(false);
  const [chatWorkspaceViewFlag11, setChatWorkspaceViewFlag11] = useState(false);
  const { scheduleSync, syncEventRef, syncDetails, syncStats } = useSession();
  const unsyncedChats = syncDetails?.unsyncedChats;
  const chatWorkspaceViewValue = useMemo(
    () =>
      new Map(
        (unsyncedChats || []).map(({ chatID, reason }) => [chatID, reason]),
      ),
    [unsyncedChats],
  );
  const { setUserMemories } = useUserMemories();
  const [, setDeletedMemoryIDs] = useDeletedMemoryIDs([]);
  const ref = useRef({});
  const [hasOpenedInitialChat, setHasOpenedInitialChat] = useState(false);
  const [chatWorkspaceViewFlag12, setChatWorkspaceViewFlag12] = useState(false);
  const [initialGithubUrl, setInitialGithubUrl] = useState(null);
  const [chatWorkspaceViewFlag13, setChatWorkspaceViewFlag13] = useState(false);
  const list = useRouter();
  const query = list.query;
  const [chatWorkspaceViewData, setData2] = useState(null);
  const [chatWorkspaceViewFlag14, setChatWorkspaceViewFlag14] = useState(false);
  const { registerHandler, unsubscribe } = useExitIntent();
  const { isDarkMode, setThemeMode } = useTheme("system");
  const {
    user,
    loadUser,
    cloudTokenPayload,
    loadCloudSyncTokenFromCookie,
    logout,
  } = useHostedUser();
  const chatWorkspaceViewText = cloudTokenPayload?.user
    ? `${cloudTokenPayload.user.id}:${cloudTokenPayload.iat}`
    : null;
  const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap5({});
  const [activatePlugins, setActivatePlugins] = useActivatePlugins2(true);
  const [chatWorkspaceViewFlag15, setChatWorkspaceViewFlag15] = useState(false);
  const [chatsLoaded, setChatsLoaded] = useState(false);
  const [chatUniqeTags, setChatUniqeTags] = useChatUniqeTags2([]);
  const [chatWorkspaceViewFlag16, setChatWorkspaceViewFlag16] = useState(false);
  const [chatWorkspaceViewFlag17, setChatWorkspaceViewFlag17] = useState(false);
  const [chatWorkspaceViewFlag18, setChatWorkspaceViewFlag18] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [plugin, setPlugin] = useState(null);
  const [chatWorkspaceViewFlag19, setChatWorkspaceViewFlag19] = useState(false);
  const [extensionURLs] = useExtensionURLs([]);
  const [chatWorkspaceViewState, setChatWorkspaceViewState] = useState(null);
  const chatWorkspaceViewValue2 = useCallback(
    (nextOpen) => setChatWorkspaceViewState(nextOpen ? "security" : null),
    [],
  );
  const [autoArchiveOldChats] = useAutoArchiveOldChats("");
  const [autoDeleteArchivedChats] = useAutoDeleteArchivedChats("");
  const [isOpen2, setIsOpen2] = useState(false);
  const [remindBackupDone] = useRemindBackupDone2(false);
  const [chatWorkspaceViewFlag20, setChatWorkspaceViewFlag20] = useState(false);
  const [shouldScrollToMessage, setShouldScrollToMessage] = useState("");
  const [syncInitiatedOnDevice, setSyncInitiatedOnDevice] =
    useSyncInitiatedOnDevice(false);
  const [hasSyncedBefore] = useState(() => !!syncStats?.lastSyncAt);
  const [isInitialSyncDone, setIsInitialSyncDone] = useState(false);
  const isMissing = !!(
    serverHostConfig.managed &&
    user &&
    user.externalUserID !== "anonymous"
  );
  const isOpen3 =
    isMissing &&
    !!cloudTokenPayload?.user &&
    !hasSyncedBefore &&
    !isInitialSyncDone;
  const [decryptPassword, setDecryptPassword] = useState("");
  const [character, setCharacter] = useState(null);
  const [userCharacters] = useUserCharacters(null);
  const getSystemCharacters = useMemo(
    () => hostConfig.systemCharacters || [],
    [hostConfig.systemCharacters],
  );
  const [currentTab, setCurrentTab] = useState("chat");
  const [isOpen4, setIsOpen4] = useState(false);
  const [isOpen5, setIsOpen5] = useState(false);
  const [isOpen6, setIsOpen6] = useState(false);
  const [isOpen7, setIsOpen7] = useState(false);
  const [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage2(false);
  const [isOpen8, setIsOpen8] = useState(false);
  const [isOpen9, setIsOpen9] = useState(false);
  const [currentOpenProjectSettingsPopup, setCurrentOpenProjectSettingsPopup] =
    useState(null);
  const [chatID2, setChatID2] = useState(null);
  const findCharacterByID = useCallback(
    (agent) =>
      [...(userCharacters || []), ...(getSystemCharacters || [])].find(
        (item) => item.id === agent,
      ),
    [userCharacters, getSystemCharacters],
  );
  const [chatWorkspaceViewState2, setChatWorkspaceViewState2] = useState(
    query?.agent ? findCharacterByID(query.agent) : null,
  );
  const [viewArchivedChats, setViewArchivedChats] = useState(false);
  const [showFirstMsgTooltip, setShowFirstMsgTooltip] = useState(false);
  const [chatWorkspaceViewFlag21, setChatWorkspaceViewFlag21] = useState(false);
  const [isOpen10, setIsOpen10] = useState(false);
  const [initialChatSystemMessage, setInitialChatSystemMessage] = useState("");
  const [isOpen11, setIsOpen11] = useState(false);
  const [isOpen12, setIsOpen12] = useState(false);
  const [chatWorkspaceViewState3, setChatWorkspaceViewState3] = useState(null);
  const handleNewChatRequestedResultResult =
    useChatWorkspaceHandleNewChatRequestedResult({
      autoArchiveOldChats,
      autoDeleteArchivedChats,
      setDeletedMemoryIDs,
      chatControllersRef,
      chatID,
      chatStoreRef,
      cloudTokenPayload,
      currentTab,
      extensionURLs,
      findCharacterByID,
      chatWorkspaceViewFlag: chatWorkspaceViewFlag19,
      getChatController,
      hasValidActiveProvider,
      hostConfig,
      initialChatIdRef,
      isDarkMode,
      isMissing,
      lastOpenedChatID,
      lastVerifiedToken,
      licenseKey4: licenseKey,
      licensePayload,
      licenseVerified,
      list,
      loadUser,
      query,
      ref,
      registerHandler,
      remindBackupDone2: remindBackupDone,
      reopenPreviousChat,
      requiresManagedProvider,
      scheduleSync,
      serverHostConfig,
      setActivatePlugins2: setActivatePlugins,
      setChatID,
      setChatUniqeTags2: setChatUniqeTags,
      setChats,
      setChatsLoaded,
      setCurrentTab,
      setDefaultEdittingIndex,
      setDeletedChatIDs,
      setEnabledPluginsMap5: setEnabledPluginsMap,
      setFlag: setChatWorkspaceViewFlag,
      setFlag13: setChatWorkspaceViewFlag12,
      setFlag14: setChatWorkspaceViewFlag13,
      setFlag15: setChatWorkspaceViewFlag14,
      setFlag19: setChatWorkspaceViewFlag16,
      setFlag2: setChatWorkspaceViewFlag2,
      setFlag20: setChatWorkspaceViewFlag17,
      setFlag22: setChatWorkspaceViewFlag19,
      setFlag23: setChatWorkspaceViewFlag20,
      setFlag24: setIsInitialSyncDone,
      setFlag3: setChatWorkspaceViewFlag3,
      setHostConfig,
      setInitialGithubUrl,
      setIsOpen10,
      setIsOpen12,
      setIsOpen2,
      setIsOpen8,
      setIsOpen9,
      setLastOpenedChatID,
      setLastVerifiedToken,
      setLicenseError,
      setLicenseKey4: setLicenseKey,
      setLicensePayload,
      setLicenseVerified,
      setSentFirstMessage2: setSentFirstMessage,
      setShouldScrollToMessage,
      setShowFirstMsgTooltip,
      setShowNotification,
      setState3: setChatWorkspaceViewState2,
      setState4: setChatWorkspaceViewState3,
      setText,
      setThemeMode,
      setUserMemories,
      setViewArchivedChats,
      chatWorkspaceViewState: chatWorkspaceViewState2,
      syncEventRef,
      syncInitiatedOnDevice,
      unsubscribe,
      user,
      value9: hasSyncedBefore,
      viewArchivedChats,
    });
  const part = useChatWorkspacePart({
    callback11:
      handleNewChatRequestedResultResult.handleNewChatRequestedResult
        .callback11,
    callback21: handleNewChatRequestedResultResult.callback21,
    recordResultCallback:
      handleNewChatRequestedResultResult.recordResult.callback3,
    recordResultCallback2:
      handleNewChatRequestedResultResult.recordResult.callback4,
    chatID,
    chatStoreRef,
    chats,
    flag12: hasOpenedInitialChat,
    handleNewChatRequested:
      handleNewChatRequestedResultResult.handleNewChatRequestedResult
        .handleNewChatRequested,
    ref,
    scheduleSync,
    setFlag12: setHasOpenedInitialChat,
    setFlag18: setChatWorkspaceViewFlag15,
    setIsOpen10,
  });
  const handleExportChatsResult = useChatWorkspaceHandleExportChats({
    callback15: handleNewChatRequestedResultResult.callback15,
    callback16: handleNewChatRequestedResultResult.callback16,
    recordResultCallback:
      handleNewChatRequestedResultResult.recordResult.callback3,
    callback8:
      handleNewChatRequestedResultResult.handleNewChatRequestedResult.callback8,
    chatStoreRef,
    count: lastLicenseReminderAt,
    hostConfig,
    getSystemCharacters,
    lastVerifiedToken,
    licensePayload,
    licenseVerified,
    scheduleSync,
    serverHostConfig,
    setChatID2,
    setCount,
    setCount2: setLastLicenseReminderAt,
    setFlag10: setChatWorkspaceViewFlag10,
    setFlag25: setChatWorkspaceViewFlag21,
    setFlag5: setChatWorkspaceViewFlag5,
    setFlag6: setChatWorkspaceViewFlag6,
    setFlag8: setChatWorkspaceViewFlag8,
    setInitialType,
    setIsOpen,
    setPlugin,
    decryptPassword,
  });
  return {
    character,
    chatControllersRef,
    chatID,
    chatID2,
    chatStoreRef,
    chats,
    chatsLoaded,
    cloudTokenPayload,
    count,
    createGenerator,
    currentOpenProjectSettingsPopup,
    currentTab,
    data,
    chatWorkspaceViewData,
    defaultEdittingIndex,
    findCharacterByID,
    chatWorkspaceViewFlag,
    chatWorkspaceViewFlag2: chatWorkspaceViewFlag10,
    chatWorkspaceViewFlag3: chatWorkspaceViewFlag11,
    chatWorkspaceViewFlag4: chatWorkspaceViewFlag12,
    chatWorkspaceViewFlag5: chatWorkspaceViewFlag13,
    chatWorkspaceViewFlag6: chatWorkspaceViewFlag14,
    chatWorkspaceViewFlag7: chatWorkspaceViewFlag15,
    chatWorkspaceViewFlag8: chatWorkspaceViewFlag16,
    chatWorkspaceViewFlag9: chatWorkspaceViewFlag2,
    chatWorkspaceViewFlag10: chatWorkspaceViewFlag17,
    chatWorkspaceViewFlag11: chatWorkspaceViewFlag18,
    chatWorkspaceViewFlag12: chatWorkspaceViewFlag19,
    chatWorkspaceViewFlag13: chatWorkspaceViewFlag20,
    chatWorkspaceViewFlag14: chatWorkspaceViewFlag21,
    chatWorkspaceViewFlag15: chatWorkspaceViewFlag3,
    chatWorkspaceViewFlag16: chatWorkspaceViewFlag4,
    chatWorkspaceViewFlag17: chatWorkspaceViewFlag5,
    chatWorkspaceViewFlag18: chatWorkspaceViewFlag6,
    chatWorkspaceViewFlag19: chatWorkspaceViewFlag7,
    chatWorkspaceViewFlag20: chatWorkspaceViewFlag8,
    chatWorkspaceViewFlag21: chatWorkspaceViewFlag9,
    getChatController,
    getModelInfo,
    globalLoading,
    handleExportChatsResult,
    handleNewChatRequestedResultResult,
    hasValidActiveProvider,
    hostConfig,
    initialChatSystemMessage,
    initialGithubUrl,
    initialType,
    isOpen,
    isOpen10,
    isOpen11,
    isOpen12,
    isOpen2,
    isOpen3,
    isOpen4,
    isOpen5,
    isOpen6,
    isOpen7,
    isOpen8,
    isOpen9,
    lastVerifiedToken,
    licenseError,
    licenseKey4: licenseKey,
    licensePayload,
    licenseVerified,
    list,
    loadCloudSyncTokenFromCookie,
    logout,
    part,
    plugin,
    ref,
    requiresManagedProvider,
    scheduleSync,
    sentFirstMessage2: sentFirstMessage,
    serverHostConfig,
    setCharacter,
    setChatID2,
    setCurrentOpenProjectSettingsPopup,
    setData,
    setData2,
    setFlag10: setChatWorkspaceViewFlag10,
    setFlag11: setChatWorkspaceViewFlag11,
    setFlag13: setChatWorkspaceViewFlag12,
    setFlag14: setChatWorkspaceViewFlag13,
    setFlag18: setChatWorkspaceViewFlag15,
    setFlag2: setChatWorkspaceViewFlag2,
    setFlag21: setChatWorkspaceViewFlag18,
    setFlag22: setChatWorkspaceViewFlag19,
    setFlag23: setChatWorkspaceViewFlag20,
    setFlag25: setChatWorkspaceViewFlag21,
    setFlag3: setChatWorkspaceViewFlag3,
    setFlag4: setChatWorkspaceViewFlag4,
    setFlag5: setChatWorkspaceViewFlag5,
    setFlag6: setChatWorkspaceViewFlag6,
    setFlag7: setChatWorkspaceViewFlag7,
    setFlag8: setChatWorkspaceViewFlag8,
    setFlag9: setChatWorkspaceViewFlag9,
    setGlobalLoading,
    setInitialChatSystemMessage,
    setInitialGithubUrl,
    setIsOpen,
    setIsOpen10,
    setIsOpen11,
    setIsOpen12,
    setIsOpen2,
    setIsOpen4,
    setIsOpen5,
    setIsOpen6,
    setIsOpen7,
    setIsOpen8,
    setIsOpen9,
    setShowFirstMsgTooltip,
    setShowNotification,
    setState2: setChatWorkspaceViewState,
    setState4: setChatWorkspaceViewState3,
    setSyncInitiatedOnDevice,
    setText,
    setText3: setDecryptPassword,
    setViewArchivedChats,
    shouldScrollToMessage,
    showFirstMsgTooltip,
    showNotification,
    chatWorkspaceViewState,
    chatWorkspaceViewState2,
    chatWorkspaceViewState3,
    text,
    chatWorkspaceViewText,
    user,
    chatWorkspaceViewValue: userCharacters,
    chatWorkspaceViewValue2: chatWorkspaceViewValue,
    chatWorkspaceViewValue3: chatWorkspaceViewValue2,
    viewArchivedChats,
  };
}
