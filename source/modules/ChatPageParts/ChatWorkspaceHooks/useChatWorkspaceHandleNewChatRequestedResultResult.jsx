import { useServerHostConfig } from "../../state/ServerHostConfigContext.jsx";
import * as React from "react";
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
import { ProviderSettingsHook } from "../../providers/ProviderSettingsHook.jsx";
import { useGenerator } from "../../ModelResponse.jsx";
import { InstalledModelsHook } from "../../providers/InstalledModelsHook.jsx";
import { ScreenWakeLockAndIcon } from "../../state/ScreenWakeLockAndIcon.jsx";
import { useSession, useUserMemories } from "../../Session.jsx";
import * as NextRouter from "next/router";
import { chatWorkspaceHandler } from "../ChatWorkspaceHandlers/chatWorkspaceHandler.jsx";
import { Theme } from "../../Theme.jsx";
import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import { UserCharactersHook } from "../../agents/UserCharactersHook.jsx";
import { useChatWorkspaceHandleNewChatRequestedResult } from "./useChatWorkspaceHandleNewChatRequestedResult.jsx";
import { useChatWorkspacePart } from "./useChatWorkspacePart.jsx";
import { useChatWorkspaceHandleExportChats } from "./useChatWorkspaceHandleExportChats.jsx";
export function useChatWorkspaceHandleNewChatRequestedResultResult() {
  let serverHostConfig = useServerHostConfig();
  let initialChatIdRef = React.useRef(createShortId());
  let chatStoreRef = React.useRef(chatStorage);
  let chatControllersRef = React.useRef(chatControllers);
  let getChatController = (value) =>
    chatControllersRef.current.has(value)
      ? chatControllersRef.current
      : chatStoreRef.current;
  let requiresManagedProvider =
    serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
  let { hasValidActiveProvider } = ProviderSettingsHook();
  let { createGenerator } = useGenerator();
  let { getModelInfo } = InstalledModelsHook();
  let [flag, setFlag] = React.useState(false);
  let [text, setText] = React.useState("");
  let [lastOpenedChatID, setLastOpenedChatID] = useLastOpenedChatID();
  let [reopenPreviousChat] = useReopenPreviousChat(false);
  let [chatID, setChatID] = React.useState(initialChatIdRef.current);
  let [chats, setChats] = React.useState([]);
  let [licenseKey4, setLicenseKey4] = useLicenseKey4("");
  let [licenseVerified, setLicenseVerified] = React.useState(
    (!!serverHostConfig.managed && !!serverHostConfig.licenseToken) || null,
  );
  let [flag2, setFlag2] = React.useState(false);
  let [flag3, setFlag3] = React.useState(false);
  let [flag4, setFlag4] = React.useState(false);
  let [flag5, setFlag5] = React.useState(false);
  let [initialType, setInitialType] = React.useState(null);
  let [count, setCount] = React.useState(0);
  let [flag6, setFlag6] = React.useState(false);
  let [count2, setCount2] = React.useState(0);
  let [hostConfig, setHostConfig] = React.useState(
    serverHostConfig || {
      hosted: false,
    },
  );
  let [showNotification, setShowNotification] = React.useState(false);
  let [licensePayload, setLicensePayload] = React.useState(null);
  let [licenseError, setLicenseError] = React.useState(null);
  let [flag7, setFlag7] = React.useState(false);
  let [data, setData] = React.useState(null);
  let [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]);
  let [defaultEdittingIndex, setDefaultEdittingIndex] = React.useState(-1);
  let [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null);
  let [flag8, setFlag8] = React.useState(false);
  let [flag9, setFlag9] = React.useState(false);
  let [globalLoading, setGlobalLoading] = React.useState({});
  ScreenWakeLockAndIcon(Object.keys(globalLoading).length > 0);
  let [flag10, setFlag10] = React.useState(false);
  let [flag11, setFlag11] = React.useState(false);
  let { scheduleSync, syncEventRef, syncDetails, syncStats } = useSession();
  let unsyncedChats = syncDetails?.unsyncedChats;
  let value2 = React.useMemo(
    () =>
      new Map(
        (unsyncedChats || []).map(({ chatID: chatID3, reason }) => [
          chatID3,
          reason,
        ]),
      ),
    [unsyncedChats],
  );
  let { setUserMemories } = useUserMemories();
  let [, callback] = useDeletedMemoryIDs([]);
  let ref = React.useRef({});
  let [flag12, setFlag12] = React.useState(false);
  let [flag13, setFlag13] = React.useState(false);
  let [initialGithubUrl, setInitialGithubUrl] = React.useState(null);
  let [flag14, setFlag14] = React.useState(false);
  let list = (0, NextRouter.useRouter)();
  let query = list.query;
  let [data2, setData2] = React.useState(null);
  let [flag15, setFlag15] = React.useState(false);
  let { registerHandler, unsubscribe } = ((...args) =>
    chatWorkspaceHandler(...args))();
  let { isDarkMode, setThemeMode } = Theme("system");
  let {
    user,
    loadUser,
    cloudTokenPayload,
    loadCloudSyncTokenFromCookie,
    logout,
  } = useHostedUser();
  let text2 = cloudTokenPayload?.user
    ? `${cloudTokenPayload.user.id}:${cloudTokenPayload.iat}`
    : null;
  let [enabledPluginsMap5, setEnabledPluginsMap5] = useEnabledPluginsMap5({});
  let [activatePlugins2, setActivatePlugins2] = useActivatePlugins2(true);
  let [flag18, setFlag18] = React.useState(false);
  let [chatsLoaded, setChatsLoaded] = React.useState(false);
  let [chatUniqeTags2, setChatUniqeTags2] = useChatUniqeTags2([]);
  let [flag19, setFlag19] = React.useState(false);
  let [flag20, setFlag20] = React.useState(false);
  let [flag21, setFlag21] = React.useState(false);
  let [isOpen, setIsOpen] = React.useState(false);
  let [plugin, setPlugin] = React.useState(null);
  let [flag22, setFlag22] = React.useState(false);
  let [extensionURLs] = useExtensionURLs([]);
  let [state2, setState2] = React.useState(null);
  let value8 = React.useCallback(
    (value) => setState2(value ? "security" : null),
    [],
  );
  let [autoArchiveOldChats] = useAutoArchiveOldChats("");
  let [autoDeleteArchivedChats] = useAutoDeleteArchivedChats("");
  let [isOpen2, setIsOpen2] = React.useState(false);
  let [remindBackupDone2] = useRemindBackupDone2(false);
  let [flag23, setFlag23] = React.useState(false);
  let [shouldScrollToMessage, setShouldScrollToMessage] = React.useState("");
  let [syncInitiatedOnDevice, setSyncInitiatedOnDevice] =
    useSyncInitiatedOnDevice(false);
  let [value9] = React.useState(() => !!syncStats?.lastSyncAt);
  let [flag24, setFlag24] = React.useState(false);
  let isMissing = !!(
    serverHostConfig.managed &&
    user &&
    user.externalUserID !== "anonymous"
  );
  let isOpen3 = isMissing && !!cloudTokenPayload?.user && !value9 && !flag24;
  let [text3, setText3] = React.useState("");
  let [character, setCharacter] = React.useState(null);
  let [value10] = UserCharactersHook(null);
  let items2 = React.useMemo(
    () => hostConfig.systemCharacters || [],
    [hostConfig.systemCharacters],
  );
  let [currentTab, setCurrentTab] = React.useState("chat");
  let [isOpen4, setIsOpen4] = React.useState(false);
  let [isOpen5, setIsOpen5] = React.useState(false);
  let [isOpen6, setIsOpen6] = React.useState(false);
  let [isOpen7, setIsOpen7] = React.useState(false);
  let [sentFirstMessage2, setSentFirstMessage2] = useSentFirstMessage2(false);
  let [isOpen8, setIsOpen8] = React.useState(false);
  let [isOpen9, setIsOpen9] = React.useState(false);
  let [currentOpenProjectSettingsPopup, setCurrentOpenProjectSettingsPopup] =
    React.useState(null);
  let [chatID2, setChatID2] = React.useState(null);
  let findCharacterByID = React.useCallback(
    (value) =>
      [...(value10 || []), ...(items2 || [])].find((item) => item.id === value),
    [value10, items2],
  );
  let [state3, setState3] = React.useState(
    query?.agent ? findCharacterByID(query.agent) : null,
  );
  let [viewArchivedChats, setViewArchivedChats] = React.useState(false);
  let [showFirstMsgTooltip, setShowFirstMsgTooltip] = React.useState(false);
  let [flag25, setFlag25] = React.useState(false);
  let [isOpen10, setIsOpen10] = React.useState(false);
  let [initialChatSystemMessage, setInitialChatSystemMessage] =
    React.useState("");
  let [isOpen11, setIsOpen11] = React.useState(false);
  let [isOpen12, setIsOpen12] = React.useState(false);
  let [state4, setState4] = React.useState(null);
  const handleNewChatRequestedResultResult =
    useChatWorkspaceHandleNewChatRequestedResult({
      autoArchiveOldChats,
      autoDeleteArchivedChats,
      callback,
      chatControllersRef,
      chatID,
      chatStoreRef,
      cloudTokenPayload,
      currentTab,
      extensionURLs,
      findCharacterByID,
      flag22,
      getChatController,
      hasValidActiveProvider,
      hostConfig,
      initialChatIdRef,
      isDarkMode,
      isMissing,
      lastOpenedChatID,
      lastVerifiedToken,
      licenseKey4,
      licensePayload,
      licenseVerified,
      list,
      loadUser,
      query,
      ref,
      registerHandler,
      remindBackupDone2,
      reopenPreviousChat,
      requiresManagedProvider,
      scheduleSync,
      serverHostConfig,
      setActivatePlugins2,
      setChatID,
      setChatUniqeTags2,
      setChats,
      setChatsLoaded,
      setCurrentTab,
      setDefaultEdittingIndex,
      setDeletedChatIDs,
      setEnabledPluginsMap5,
      setFlag,
      setFlag13,
      setFlag14,
      setFlag15,
      setFlag19,
      setFlag2,
      setFlag20,
      setFlag22,
      setFlag23,
      setFlag24,
      setFlag3,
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
      setLicenseKey4,
      setLicensePayload,
      setLicenseVerified,
      setSentFirstMessage2,
      setShouldScrollToMessage,
      setShowFirstMsgTooltip,
      setShowNotification,
      setState3,
      setState4,
      setText,
      setThemeMode,
      setUserMemories,
      setViewArchivedChats,
      state3,
      syncEventRef,
      syncInitiatedOnDevice,
      unsubscribe,
      user,
      value9,
      viewArchivedChats,
    });
  const part = useChatWorkspacePart({
    callback11:
      handleNewChatRequestedResultResult.handleNewChatRequestedResult
        .callback11,
    callback21: handleNewChatRequestedResultResult.callback21,
    callback3: handleNewChatRequestedResultResult.recordResult.callback3,
    callback4: handleNewChatRequestedResultResult.recordResult.callback4,
    chatID,
    chatStoreRef,
    chats,
    flag12,
    handleNewChatRequested:
      handleNewChatRequestedResultResult.handleNewChatRequestedResult
        .handleNewChatRequested,
    ref,
    scheduleSync,
    setFlag12,
    setFlag18,
    setIsOpen10,
  });
  const handleExportChatsResult = useChatWorkspaceHandleExportChats({
    callback15: handleNewChatRequestedResultResult.callback15,
    callback16: handleNewChatRequestedResultResult.callback16,
    callback3: handleNewChatRequestedResultResult.recordResult.callback3,
    callback8:
      handleNewChatRequestedResultResult.handleNewChatRequestedResult.callback8,
    chatStoreRef,
    count2,
    hostConfig,
    items2,
    lastVerifiedToken,
    licensePayload,
    licenseVerified,
    scheduleSync,
    serverHostConfig,
    setChatID2,
    setCount,
    setCount2,
    setFlag10,
    setFlag25,
    setFlag5,
    setFlag6,
    setFlag8,
    setInitialType,
    setIsOpen,
    setPlugin,
    text3,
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
    data2,
    defaultEdittingIndex,
    findCharacterByID,
    flag,
    flag10,
    flag11,
    flag13,
    flag14,
    flag15,
    flag18,
    flag19,
    flag2,
    flag20,
    flag21,
    flag22,
    flag23,
    flag25,
    flag3,
    flag4,
    flag5,
    flag6,
    flag7,
    flag8,
    flag9,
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
    licenseKey4,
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
    sentFirstMessage2,
    serverHostConfig,
    setCharacter,
    setChatID2,
    setCurrentOpenProjectSettingsPopup,
    setData,
    setData2,
    setFlag10,
    setFlag11,
    setFlag13,
    setFlag14,
    setFlag18,
    setFlag2,
    setFlag21,
    setFlag22,
    setFlag23,
    setFlag25,
    setFlag3,
    setFlag4,
    setFlag5,
    setFlag6,
    setFlag7,
    setFlag8,
    setFlag9,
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
    setState2,
    setState4,
    setSyncInitiatedOnDevice,
    setText,
    setText3,
    setViewArchivedChats,
    shouldScrollToMessage,
    showFirstMsgTooltip,
    showNotification,
    state2,
    state3,
    state4,
    text,
    text2,
    user,
    value10,
    value2,
    value8,
    viewArchivedChats,
  };
}
