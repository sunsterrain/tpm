import { useServerHostConfig } from "../../../services/api/serverHostConfig.js";
import { useCallback, useMemo, useRef, useState } from "react";
import { createShortId } from "../../../shared/utils/text.js";
import { chatStorage } from "../../../services/storage/ChatStorage.js";
import { useDeletedMemoryIDs } from "../../agents/agentPreferences.js";
import {
  useLastVerifiedToken,
  useLicenseKey,
  useSentFirstMessage,
} from "../../account/accountPreferences.js";
import { useExtensionURLs } from "../../settings/appPreferences.js";
import { useSyncInitiatedOnDevice, useRemindBackupDone } from "../../backup/syncPreferences.js";
import {
  useLastOpenedChatID,
  useReopenPreviousChat,
  useDeletedChatIDs,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
  useChatUniqueTags,
} from "../../chat/history/chatListPreferences.js";
import { useEnabledPluginsMap, useActivatePlugins } from "../../plugins/pluginPreferences.js";
import { temporaryChatStore } from "../../chat/history/temporaryChatStore.js";
import { useProviders } from "../../providers/useProviders.js";
import { useGenerator } from "../../chat/generation/useGenerator.js";
import { useInstalledModels } from "../../models/useInstalledModels.js";
import { useScreenWakeLock } from "../../../services/browser/useScreenWakeLock.js";
import { useUserMemories } from "../../../services/sync/useUserMemories.js";
import { useSession } from "../../../services/sync/Session.js";
import { useRouter } from "next/router";
import { useExitIntent } from "use-exit-intent";
import { useTheme } from "../../../application/useTheme.js";
import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import { useUserCharacters } from "../../agents/useUserCharacters.js";
import { useChatWorkspaceHandleNewChatRequestedResult } from "./useChatWorkspaceHandleNewChatRequestedResult.js";
import { useChatWorkspacePart } from "./useChatWorkspacePart.js";
import { useChatWorkspaceHandleExportChats } from "./useChatWorkspaceHandleExportChats.js";

export function useChatWorkspaceView() {
  const serverHostConfig = useServerHostConfig();
  const initialChatIdRef = useRef(createShortId());
  const chatStoreRef = useRef(chatStorage);
  const temporaryChatStoreRef = useRef(temporaryChatStore);
  const getChatStore = (chatController) =>
    temporaryChatStoreRef.current.has(chatController)
      ? temporaryChatStoreRef.current
      : chatStoreRef.current;
  const requiresManagedProvider = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
  const { hasValidActiveProvider } = useProviders();
  const { createGenerator } = useGenerator();
  const { getModelInfo } = useInstalledModels();
  const [isWorkspaceReady, setIsWorkspaceReady] = useState(false);
  const [chatTitle, setChatTitle] = useState("");
  const [lastOpenedChatID, setLastOpenedChatID] = useLastOpenedChatID();
  const [reopenPreviousChat] = useReopenPreviousChat(false);
  const [chatID, setChatID] = useState(initialChatIdRef.current);
  const [chats, setChats] = useState([]);
  const [licenseKey, setLicenseKey] = useLicenseKey("");
  const [licenseVerified, setLicenseVerified] = useState(
    (!!serverHostConfig.managed && !!serverHostConfig.licenseToken) || null,
  );
  const [openBuy, setOpenBuy] = useState(false);
  const [isLicenseKeyDialogOpen, setIsLicenseKeyDialogOpen] = useState(false);
  const [isLazySettingsPanelOpen, setIsLazySettingsPanelOpen] = useState(false);
  const [isManageSharedLinksOpen, setIsManageSharedLinksOpen] = useState(false);
  const [initialType, setInitialType] = useState(null);
  const [sharedLinksKey, setSharedLinksKey] = useState(0);
  const [isLicenseReminderDialogOpen, setIsLicenseReminderDialogOpen] = useState(false);
  const [lastLicenseReminderAt, setLastLicenseReminderAt] = useState(0);
  const [hostConfig, setHostConfig] = useState(
    serverHostConfig || {
      hosted: false,
    },
  );
  const [showNotification, setShowNotification] = useState(false);
  const [licensePayload, setLicensePayload] = useState(null);
  const [licenseError, setLicenseError] = useState(null);
  const [isBackupSyncDialogOpen, setIsBackupSyncDialogOpen] = useState(false);
  const [cloudStorageExceededData, setCloudStorageExceededData] = useState(null);
  const [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]);
  const [defaultEditingIndex, setDefaultEditingIndex] = useState(-1);
  const [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null);
  const [isAdminAuthDialogOpen, setIsAdminAuthDialogOpen] = useState(false);
  const [isDecryptKeysDialogOpen, setIsDecryptKeysDialogOpen] = useState(false);
  const [globalLoading, setGlobalLoading] = useState({});
  useScreenWakeLock(Object.keys(globalLoading).length > 0);
  const [isSpeechSettingsDialogOpen, setIsSpeechSettingsDialogOpen] = useState(false);
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);
  const { scheduleSync, syncEventRef, syncDetails, syncStats } = useSession();
  const unsyncedChats = syncDetails?.unsyncedChats;
  const unsyncedReasonByChat = useMemo(
    () => new Map((unsyncedChats || []).map(({ chatID, reason }) => [chatID, reason])),
    [unsyncedChats],
  );
  const { setUserMemories } = useUserMemories();
  const [, setDeletedMemoryIDs] = useDeletedMemoryIDs([]);
  const mountedChatsRef = useRef({});
  const [hasOpenedInitialChat, setHasOpenedInitialChat] = useState(false);
  const [isPluginImportDialogOpen, setIsPluginImportDialogOpen] = useState(false);
  const [initialGithubUrl, setInitialGithubUrl] = useState(null);
  const [isSkillUploaderOpen, setIsSkillUploaderOpen] = useState(false);
  const router = useRouter();
  const query = router.query;
  const [importedData, setImportedData] = useState(null);
  const [isServerLicenseExpired, setIsServerLicenseExpired] = useState(false);
  const { registerHandler, unsubscribe } = useExitIntent();
  const { isDarkMode, setThemeMode } = useTheme("system");
  const { user, loadUser, cloudTokenPayload, loadCloudSyncTokenFromCookie, logout } =
    useHostedUser();
  const cloudSessionKey = cloudTokenPayload?.user
    ? `${cloudTokenPayload.user.id}:${cloudTokenPayload.iat}`
    : null;
  const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({});
  const [activatePlugins, setActivatePlugins] = useActivatePlugins(true);
  const [isProfileSettingsOpen, setIsProfileSettingsOpen] = useState(false);
  const [chatsLoaded, setChatsLoaded] = useState(false);
  const [chatUniqeTags, setChatUniqeTags] = useChatUniqueTags([]);
  const [areThirdPartyCookiesBlocked, setAreThirdPartyCookiesBlocked] = useState(false);
  const [isInsecureOrigin, setIsInsecureOrigin] = useState(false);
  const [isSidebarColorDialogOpen, setIsSidebarColorDialogOpen] = useState(false);
  const [isPluginsOpen, setIsPluginsOpen] = useState(false);
  const [plugin, setPlugin] = useState(null);
  const [isLandingPageOpen, setIsLandingPageOpen] = useState(false);
  const [extensionURLs] = useExtensionURLs([]);
  const [target, setTarget] = useState(null);
  const openAccountSecurity = useCallback(
    (nextOpen) => setTarget(nextOpen ? "security" : null),
    [],
  );
  const [autoArchiveOldChats] = useAutoArchiveOldChats("");
  const [autoDeleteArchivedChats] = useAutoDeleteArchivedChats("");
  const [isBackupReminderOpen, setIsBackupReminderOpen] = useState(false);
  const [remindBackupDone] = useRemindBackupDone(false);
  const [isSyncScreenOpen, setIsSyncScreenOpen] = useState(false);
  const [shouldScrollToMessage, setShouldScrollToMessage] = useState("");
  const [syncInitiatedOnDevice, setSyncInitiatedOnDevice] = useSyncInitiatedOnDevice(false);
  const [hasSyncedBefore] = useState(() => !!syncStats?.lastSyncAt);
  const [isInitialSyncDone, setIsInitialSyncDone] = useState(false);
  const isManagedSignedInUser = !!(
    serverHostConfig.managed &&
    user &&
    user.externalUserID !== "anonymous"
  );
  const isInitialSyncPending =
    isManagedSignedInUser && !!cloudTokenPayload?.user && !hasSyncedBefore && !isInitialSyncDone;
  const [decryptPassword, setDecryptPassword] = useState("");
  const [character, setCharacter] = useState(null);
  const [userCharacters] = useUserCharacters(null);
  const getSystemCharacters = useMemo(
    () => hostConfig.systemCharacters || [],
    [hostConfig.systemCharacters],
  );
  const [currentTab, setCurrentTab] = useState("chat");
  const [openSupportPopup, setOpenSupportPopup] = useState(false);
  const [openAPIKeysPopup, setOpenAPIKeysPopup] = useState(false);
  const [isDataModeDialogOpen, setIsDataModeDialogOpen] = useState(false);
  const [openCloudLoginPopup, setOpenCloudLoginPopup] = useState(false);
  const [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage(false);
  const [isImportAgentsDialogOpen, setIsImportAgentsDialogOpen] = useState(false);
  const [isExitIntentDialogOpen, setIsExitIntentDialogOpen] = useState(false);
  const [currentOpenProjectSettingsPopup, setCurrentOpenProjectSettingsPopup] = useState(null);
  const [chatIDToShare, setChatIDToShare] = useState(null);
  const findCharacterByID = useCallback(
    (agent) =>
      [...(userCharacters || []), ...(getSystemCharacters || [])].find((item) => item.id === agent),
    [userCharacters, getSystemCharacters],
  );
  const [characterFromLink, setCharacterFromLink] = useState(
    query?.agent ? findCharacterByID(query.agent) : null,
  );
  const [viewArchivedChats, setViewArchivedChats] = useState(false);
  const [showFirstMsgTooltip, setShowFirstMsgTooltip] = useState(false);
  const [isWellDoneCardVisible, setIsWellDoneCardVisible] = useState(false);
  const [isUnsyncedChatsDialogOpen, setIsUnsyncedChatsDialogOpen] = useState(false);
  const [initialChatSystemMessage, setInitialChatSystemMessage] = useState("");
  const [isKbWelcomeDialogOpen, setIsKbWelcomeDialogOpen] = useState(false);
  const [isForkingChat, setIsForkingChat] = useState(false);
  const [forkError, setForkError] = useState(null);
  const workspaceSession = useChatWorkspaceHandleNewChatRequestedResult({
    autoArchiveOldChats,
    autoDeleteArchivedChats,
    setDeletedMemoryIDs,
    temporaryChatStoreRef,
    chatID,
    chatStoreRef,
    cloudTokenPayload,
    currentTab,
    extensionURLs,
    findCharacterByID,
    isLandingPageOpen,
    getChatStore,
    hasValidActiveProvider,
    hostConfig,
    initialChatIdRef,
    isDarkMode,
    isManagedSignedInUser,
    lastOpenedChatID,
    lastVerifiedToken,
    licenseKey,
    licensePayload,
    licenseVerified,
    list: router,
    loadUser,
    query,
    mountedChatsRef,
    registerHandler,
    remindBackupDone,
    reopenPreviousChat,
    requiresManagedProvider,
    scheduleSync,
    serverHostConfig,
    setActivatePlugins,
    setChatID,
    setChatUniqeTags,
    setChats,
    setChatsLoaded,
    setCurrentTab,
    setDefaultEditingIndex,
    setDeletedChatIDs,
    setEnabledPluginsMap,
    setIsWorkspaceReady,
    setIsPluginImportDialogOpen,
    setIsSkillUploaderOpen,
    setIsServerLicenseExpired,
    setAreThirdPartyCookiesBlocked,
    setOpenBuy,
    setIsInsecureOrigin,
    setIsLandingPageOpen,
    setIsSyncScreenOpen,
    setIsInitialSyncDone,
    setIsLicenseKeyDialogOpen,
    setHostConfig,
    setInitialGithubUrl,
    setIsUnsyncedChatsDialogOpen,
    setIsForkingChat,
    setIsBackupReminderOpen,
    setIsImportAgentsDialogOpen,
    setIsExitIntentDialogOpen,
    setLastOpenedChatID,
    setLastVerifiedToken,
    setLicenseError,
    setLicenseKey,
    setLicensePayload,
    setLicenseVerified,
    setSentFirstMessage,
    setShouldScrollToMessage,
    setShowFirstMsgTooltip,
    setShowNotification,
    setCharacterFromLink,
    setForkError,
    setText: setChatTitle,
    setThemeMode,
    setUserMemories,
    setViewArchivedChats,
    characterFromLink,
    syncEventRef,
    syncInitiatedOnDevice,
    unsubscribe,
    user,
    hasSyncedBefore,
    viewArchivedChats,
  });
  const part = useChatWorkspacePart({
    updateChatFields: workspaceSession.chatActions.updateChatFields,
    openChat: workspaceSession.openChat,
    recordResultCallback: workspaceSession.recordResult.recordResultCallback,
    setChatsArchived: workspaceSession.recordResult.setChatsArchived,
    chatID,
    chatStoreRef,
    chats,
    hasOpenedInitialChat,
    handleNewChatRequested: workspaceSession.chatActions.handleNewChatRequested,
    mountedChatsRef,
    scheduleSync,
    setHasOpenedInitialChat,
    setIsProfileSettingsOpen,
    setIsUnsyncedChatsDialogOpen,
  });
  const workspaceActions = useChatWorkspaceHandleExportChats({
    hasSendFirstMessage: workspaceSession.hasSendFirstMessage,
    clearFirstMessageQuery: workspaceSession.clearFirstMessageQuery,
    recordResultCallback: workspaceSession.recordResult.recordResultCallback,
    updateCurrentTab: workspaceSession.chatActions.updateCurrentTab,
    chatStoreRef,
    count: lastLicenseReminderAt,
    hostConfig,
    getSystemCharacters,
    lastVerifiedToken,
    licensePayload,
    licenseVerified,
    scheduleSync,
    serverHostConfig,
    setChatID: setChatIDToShare,
    setCount: setSharedLinksKey,
    setLastLicenseReminderAt,
    setIsSpeechSettingsDialogOpen,
    setIsWellDoneCardVisible,
    setIsManageSharedLinksOpen,
    setIsLicenseReminderDialogOpen,
    setIsAdminAuthDialogOpen,
    setInitialType,
    setIsOpen: setIsPluginsOpen,
    setPlugin,
    decryptPassword,
  });
  return {
    character,
    temporaryChatStoreRef,
    chatID,
    chatIDToShare,
    chatStoreRef,
    chats,
    chatsLoaded,
    cloudTokenPayload,
    count: sharedLinksKey,
    createGenerator,
    currentOpenProjectSettingsPopup,
    currentTab,
    data: cloudStorageExceededData,
    importedData,
    defaultEditingIndex,
    findCharacterByID,
    isWorkspaceReady,
    isSpeechSettingsDialogOpen,
    isChangelogOpen,
    isPluginImportDialogOpen,
    isSkillUploaderOpen,
    isServerLicenseExpired,
    isProfileSettingsOpen,
    areThirdPartyCookiesBlocked,
    openBuy,
    isInsecureOrigin,
    isSidebarColorDialogOpen,
    isLandingPageOpen,
    isSyncScreenOpen,
    isWellDoneCardVisible,
    isLicenseKeyDialogOpen,
    isLazySettingsPanelOpen,
    isManageSharedLinksOpen,
    isLicenseReminderDialogOpen,
    isBackupSyncDialogOpen,
    isAdminAuthDialogOpen,
    isDecryptKeysDialogOpen,
    getChatStore,
    getModelInfo,
    globalLoading,
    workspaceActions,
    workspaceSession,
    hasValidActiveProvider,
    hostConfig,
    initialChatSystemMessage,
    initialGithubUrl,
    initialType,
    isOpen: isPluginsOpen,
    isUnsyncedChatsDialogOpen,
    isKbWelcomeDialogOpen,
    isForkingChat,
    isBackupReminderOpen,
    isInitialSyncPending,
    openSupportPopup,
    openAPIKeysPopup,
    isDataModeDialogOpen,
    openCloudLoginPopup,
    isImportAgentsDialogOpen,
    isExitIntentDialogOpen,
    lastVerifiedToken,
    licenseError,
    licenseKey,
    licensePayload,
    licenseVerified,
    list: router,
    loadCloudSyncTokenFromCookie,
    logout,
    part,
    plugin,
    mountedChatsRef,
    requiresManagedProvider,
    scheduleSync,
    sentFirstMessage,
    serverHostConfig,
    setCharacter,
    setChatID: setChatIDToShare,
    setCurrentOpenProjectSettingsPopup,
    setData: setCloudStorageExceededData,
    setImportedData,
    setIsSpeechSettingsDialogOpen,
    setIsChangelogOpen,
    setIsPluginImportDialogOpen,
    setIsSkillUploaderOpen,
    setIsProfileSettingsOpen,
    setOpenBuy,
    setIsSidebarColorDialogOpen,
    setIsLandingPageOpen,
    setIsSyncScreenOpen,
    setIsWellDoneCardVisible,
    setIsLicenseKeyDialogOpen,
    setIsLazySettingsPanelOpen,
    setIsManageSharedLinksOpen,
    setIsLicenseReminderDialogOpen,
    setIsBackupSyncDialogOpen,
    setIsAdminAuthDialogOpen,
    setIsDecryptKeysDialogOpen,
    setGlobalLoading,
    setInitialChatSystemMessage,
    setInitialGithubUrl,
    setIsOpen: setIsPluginsOpen,
    setIsUnsyncedChatsDialogOpen,
    setIsKbWelcomeDialogOpen,
    setIsForkingChat,
    setIsBackupReminderOpen,
    setOpenSupportPopup,
    setOpenAPIKeysPopup,
    setIsDataModeDialogOpen,
    setOpenCloudLoginPopup,
    setIsImportAgentsDialogOpen,
    setIsExitIntentDialogOpen,
    setShowFirstMsgTooltip,
    setShowNotification,
    setTarget,
    setForkError,
    setSyncInitiatedOnDevice,
    setText: setChatTitle,
    setDecryptPassword,
    setViewArchivedChats,
    shouldScrollToMessage,
    showFirstMsgTooltip,
    showNotification,
    target,
    characterFromLink,
    forkError,
    text: chatTitle,
    cloudSessionKey,
    user,
    userCharacters,
    unsyncedReasonByChat,
    openAccountSecurity,
    viewArchivedChats,
  };
}
