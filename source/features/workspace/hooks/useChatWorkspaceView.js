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
import { useWorkspaceDialogState } from "./useWorkspaceDialogState.js";
import { useWorkspaceSession } from "./useWorkspaceSession.js";
import { useWorkspaceChatItemActions } from "./useWorkspaceChatItemActions.js";
import { useWorkspaceActions } from "./useWorkspaceActions.js";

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
  const dialogs = useWorkspaceDialogState();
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
  const [initialType, setInitialType] = useState(null);
  const [sharedLinksKey, setSharedLinksKey] = useState(0);
  const [lastLicenseReminderAt, setLastLicenseReminderAt] = useState(0);
  const [hostConfig, setHostConfig] = useState(
    serverHostConfig || {
      hosted: false,
    },
  );
  const [showNotification, setShowNotification] = useState(false);
  const [licensePayload, setLicensePayload] = useState(null);
  const [licenseError, setLicenseError] = useState(null);
  const [cloudStorageExceededData, setCloudStorageExceededData] = useState(null);
  const [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]);
  const [defaultEditingIndex, setDefaultEditingIndex] = useState(-1);
  const [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null);
  const [globalLoading, setGlobalLoading] = useState({});
  useScreenWakeLock(Object.keys(globalLoading).length > 0);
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
  const [initialGithubUrl, setInitialGithubUrl] = useState(null);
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
  const [chatsLoaded, setChatsLoaded] = useState(false);
  const [chatUniqeTags, setChatUniqeTags] = useChatUniqueTags([]);
  const [areThirdPartyCookiesBlocked, setAreThirdPartyCookiesBlocked] = useState(false);
  const [isInsecureOrigin, setIsInsecureOrigin] = useState(false);
  const [plugin, setPlugin] = useState(null);
  const [extensionURLs] = useExtensionURLs([]);
  const [target, setTarget] = useState(null);
  const openAccountSecurity = useCallback(
    (nextOpen) => setTarget(nextOpen ? "security" : null),
    [],
  );
  const [autoArchiveOldChats] = useAutoArchiveOldChats("");
  const [autoDeleteArchivedChats] = useAutoDeleteArchivedChats("");
  const [remindBackupDone] = useRemindBackupDone(false);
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
  const systemCharacters = useMemo(
    () => hostConfig.systemCharacters || [],
    [hostConfig.systemCharacters],
  );
  const [currentTab, setCurrentTab] = useState("chat");
  const [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage(false);
  const [currentOpenProjectSettingsPopup, setCurrentOpenProjectSettingsPopup] = useState(null);
  const [chatIDToShare, setChatIDToShare] = useState(null);
  const findCharacterByID = useCallback(
    (agent) =>
      [...(userCharacters || []), ...(systemCharacters || [])].find((item) => item.id === agent),
    [userCharacters, systemCharacters],
  );
  const [characterFromLink, setCharacterFromLink] = useState(
    query?.agent ? findCharacterByID(query.agent) : null,
  );
  const [viewArchivedChats, setViewArchivedChats] = useState(false);
  const [showFirstMsgTooltip, setShowFirstMsgTooltip] = useState(false);
  const [initialChatSystemMessage, setInitialChatSystemMessage] = useState("");
  const [isForkingChat, setIsForkingChat] = useState(false);
  const [forkError, setForkError] = useState(null);
  const workspaceSession = useWorkspaceSession({
    ...dialogs,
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
    router,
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
    setIsServerLicenseExpired,
    setAreThirdPartyCookiesBlocked,
    setIsInsecureOrigin,
    setIsInitialSyncDone,
    setHostConfig,
    setInitialGithubUrl,
    setIsForkingChat,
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
    setChatTitle,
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
  const chatItemActions = useWorkspaceChatItemActions({
    updateChatFields: workspaceSession.chatActions.updateChatFields,
    openChat: workspaceSession.openChat,
    mergeUpdatedChats: workspaceSession.workspaceData.mergeUpdatedChats,
    setChatsArchived: workspaceSession.workspaceData.setChatsArchived,
    chatID,
    chatStoreRef,
    chats,
    hasOpenedInitialChat,
    handleNewChatRequested: workspaceSession.chatActions.handleNewChatRequested,
    mountedChatsRef,
    scheduleSync,
    setHasOpenedInitialChat,
    setIsProfileSettingsOpen: dialogs.setIsProfileSettingsOpen,
    setIsUnsyncedChatsDialogOpen: dialogs.setIsUnsyncedChatsDialogOpen,
  });
  const workspaceActions = useWorkspaceActions({
    isFirstMessageLink: workspaceSession.isFirstMessageLink,
    clearFirstMessageQuery: workspaceSession.clearFirstMessageQuery,
    mergeUpdatedChats: workspaceSession.workspaceData.mergeUpdatedChats,
    updateCurrentTab: workspaceSession.chatActions.updateCurrentTab,
    chatStoreRef,
    lastLicenseReminderAt,
    hostConfig,
    systemCharacters,
    lastVerifiedToken,
    licensePayload,
    licenseVerified,
    scheduleSync,
    serverHostConfig,
    setChatIDToShare,
    setSharedLinksKey,
    setLastLicenseReminderAt,
    setIsSpeechSettingsDialogOpen: dialogs.setIsSpeechSettingsDialogOpen,
    setIsWellDoneCardVisible: dialogs.setIsWellDoneCardVisible,
    setIsManageSharedLinksOpen: dialogs.setIsManageSharedLinksOpen,
    setIsLicenseReminderDialogOpen: dialogs.setIsLicenseReminderDialogOpen,
    setIsAdminAuthDialogOpen: dialogs.setIsAdminAuthDialogOpen,
    setInitialType,
    setIsOpen: dialogs.setIsPluginsOpen,
    setPlugin,
    decryptPassword,
  });
  return {
    ...dialogs,
    character,
    temporaryChatStoreRef,
    chatID,
    chatIDToShare,
    chatStoreRef,
    chats,
    chatsLoaded,
    cloudTokenPayload,
    sharedLinksKey,
    createGenerator,
    currentOpenProjectSettingsPopup,
    currentTab,
    cloudStorageExceededData,
    importedData,
    defaultEditingIndex,
    findCharacterByID,
    isWorkspaceReady,
    isServerLicenseExpired,
    areThirdPartyCookiesBlocked,
    isInsecureOrigin,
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
    isOpen: dialogs.isPluginsOpen,
    isForkingChat,
    isInitialSyncPending,
    lastVerifiedToken,
    licenseError,
    licenseKey,
    licensePayload,
    licenseVerified,
    router,
    loadCloudSyncTokenFromCookie,
    logout,
    chatItemActions,
    plugin,
    mountedChatsRef,
    requiresManagedProvider,
    scheduleSync,
    sentFirstMessage,
    serverHostConfig,
    setCharacter,
    setChatIDToShare,
    setCurrentOpenProjectSettingsPopup,
    setCloudStorageExceededData,
    setImportedData,
    setGlobalLoading,
    setInitialChatSystemMessage,
    setInitialGithubUrl,
    setIsOpen: dialogs.setIsPluginsOpen,
    setIsForkingChat,
    setShowFirstMsgTooltip,
    setShowNotification,
    setTarget,
    setForkError,
    setSyncInitiatedOnDevice,
    setChatTitle,
    setDecryptPassword,
    setViewArchivedChats,
    shouldScrollToMessage,
    showFirstMsgTooltip,
    showNotification,
    target,
    characterFromLink,
    forkError,
    chatTitle,
    cloudSessionKey,
    user,
    userCharacters,
    unsyncedReasonByChat,
    openAccountSecurity,
    viewArchivedChats,
  };
}
