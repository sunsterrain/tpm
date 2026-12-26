import {
  useResetOpenAIProxyAt,
  useCurrentCompletionEndpoint,
} from "../../providers/providerPreferences.js";
import { useSidebarColorHue } from "../../settings/appearancePreferences.js";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../../shared/utils/colors.js";
import { useCallback, useEffect, useState } from "react";
import { useWorkspaceData } from "./useWorkspaceData.js";
import Cookies from "js-cookie";
import { useWorkspaceChatActions } from "./useWorkspaceChatActions.js";
import { useMountEffect } from "../../../shared/hooks/useMountEffect.js";
import { startWorkspace } from "../startup/startWorkspace.js";
import { setUser } from "@sentry/browser";
import { useLandingPageCheck } from "./useLandingPageCheck.js";
import { useLicenseCheck } from "./useLicenseCheck.js";
import { useWorkspacePageEffects } from "./useWorkspacePageEffects.js";

export function useWorkspaceSession({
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
}) {
  const [storedSidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
  const [resetOpenAIProxyAt, setResetOpenAIProxyAt] = useResetOpenAIProxyAt(0);
  const [currentCompletionEndpoint, setCurrentCompletionEndpoint] = useCurrentCompletionEndpoint(
    "https://api.openai.com/v1/chat/completions",
  );
  const [isCloudLoginOpen, setIsCloudLoginOpen] = useState(false);
  const isLicenseRequired =
    !isLandingPageOpen &&
    (hostConfig.hosted ? hostConfig.requireLicenseKey : licenseVerified === false);
  const sidebarColorHue = Number.isInteger(hostConfig?.sidebarColorHue)
    ? hostConfig?.sidebarColorHue
    : storedSidebarColorHue;
  const workspaceData = useWorkspaceData({
    setDeletedMemoryIDs,
    chatStoreRef,
    isDarkMode,
    scheduleSync,
    setChatUniqeTags,
    setChats,
    setChatsLoaded,
    setUserMemories,
    sidebarColorHue,
    viewArchivedChats,
  });
  const remindBackup = useCallback(() => {
    const cloudToken = Cookies.get("typingmindcloud_token");
    if (licenseVerified && hasValidActiveProvider && !remindBackupDone && !cloudToken) {
      openBackupReminder();
    }
  }, [licenseVerified, remindBackupDone, hasValidActiveProvider]);
  const chatActions = useWorkspaceChatActions({
    mergeUpdatedChats: workspaceData.mergeUpdatedChats,
    setChatsArchived: workspaceData.setChatsArchived,
    refreshChats: workspaceData.refreshChats,
    remindBackup,
    temporaryChatStoreRef,
    chatID,
    chatStoreRef,
    findCharacterByID,
    getChatStore,
    initialChatIdRef,
    requiresManagedProvider,
    scheduleSync,
    setChatID,
    setCurrentTab,
    setDefaultEditingIndex,
    setDeletedChatIDs,
    setIsForkingChat,
    setLastOpenedChatID,
    setSentFirstMessage,
    setCharacterFromLink,
    setForkError,
    setChatTitle,
    setViewArchivedChats,
  });
  useMountEffect(() =>
    startWorkspace({
      autoArchiveOldChats,
      autoDeleteArchivedChats,
      archiveChats: chatActions.archiveChats,
      isFirstMessageLink,
      applyLicenseToken,
      refreshLicenseStatus,
      verifyLicense,
      reloadIfSignedOut,
      openChat,
      refreshChats: workspaceData.refreshChats,
      deleteChatsByIDs: chatActions.handleDeleteChatsByIDs,
      chatStoreRef,
      extensionURLs,
      hostConfig,
      isManagedSignedInUser,
      lastOpenedChatID,
      licenseKey,
      query,
      reopenPreviousChat,
      resetOpenAIProxyAt,
      scheduleSync,
      serverHostConfig,
      setActivatePlugins,
      setChatID,
      setCurrentCompletionEndpoint,
      setEnabledPluginsMap,
      setIsWorkspaceReady,
      setIsPluginImportDialogOpen,
      setAreThirdPartyCookiesBlocked,
      setOpenBuy,
      setIsInsecureOrigin,
      setHostConfig,
      setInitialGithubUrl,
      setIsUnsyncedChatsDialogOpen,
      setIsImportAgentsDialogOpen,
      setResetOpenAIProxyAt,
      setShowFirstMsgTooltip,
      setShowNotification,
      setThemeMode,
      hasSyncedBefore,
    }),
  );
  const isFirstMessageLink = () =>
    !!new URLSearchParams(window.location.search).get("send-first-message");
  useWorkspacePageEffects({
    isFirstMessageLink,
    workspaceData,
    mountedChatsRef,
    setIsSyncScreenOpen,
    setIsInitialSyncDone,
    syncEventRef,
    syncInitiatedOnDevice,
    hostConfig,
    query,
    characterFromLink,
    findCharacterByID,
    setCharacterFromLink,
    router,
    currentTab,
    isDarkMode,
    licenseVerified,
    unsubscribe,
    registerHandler,
    setIsExitIntentDialogOpen,
  });
  const openBackupReminder = () => {
    if (
      [
        "https://setapp.typingcloud.com",
        "https://www.typingmind.com",
        "http://localhost:8151",
      ].includes(window.location.origin)
    ) {
      setIsBackupReminderOpen(true);
    }
  };
  useLandingPageCheck({
    hostConfig,
    setIsSkillUploaderOpen,
    licenseVerified,
    setIsLicenseKeyDialogOpen,
    setIsLandingPageOpen,
  });
  const { applyLicenseToken, refreshLicenseStatus, verifyLicense } = useLicenseCheck({
    setLastVerifiedToken,
    setLicensePayload,
    serverHostConfig,
    user,
    setLicenseVerified,
    lastVerifiedToken,
    setIsServerLicenseExpired,
    setIsLicenseKeyDialogOpen,
    setLicenseError,
    setLicenseKey,
    licenseKey,
  });
  const getChatData = useCallback(
    async (targetChatID) => await chatStoreRef.current.getChatData(targetChatID),
    [],
  );
  const clearFirstMessageQuery = useCallback(() => {
    const { "send-first-message": firstMessage, ...query } = router.query;
    router.push(
      {
        pathname: router.pathname,
        query,
      },
      undefined,
      {
        shallow: true,
      },
    );
  }, [router]);
  useEffect(() => {
    workspaceData.verifyLicenseKeyRef.current = () => {
      if (!lastVerifiedToken && licenseKey) {
        verifyLicense(licenseKey);
      }
    };
  }, [lastVerifiedToken, licenseKey, verifyLicense]);
  useEffect(() => {
    const user = {};
    if (cloudTokenPayload?.user?.id) {
      user.id = cloudTokenPayload.user.id;
    }
    if (licensePayload?.payload?.licenseID) {
      user.licenseID = licensePayload.payload.licenseID;
    }
    if (Object.keys(user).length) {
      setUser(user);
    }
  }, [licensePayload, cloudTokenPayload]);
  useEffect(() => {
    if (requiresManagedProvider && cloudTokenPayload?.user && !user) {
      setIsCloudLoginOpen(true);
    }
  }, [requiresManagedProvider, cloudTokenPayload, user]);
  const reloadIfSignedOut = async () => {
    if (requiresManagedProvider && user && !(await loadUser())) {
      window.location.reload();
    }
  };
  const openChat = useCallback(
    (chat, historyState, { replaceURL = true } = {}) => {
      if (replaceURL) {
        window.history.replaceState(historyState, undefined, "#chat=" + chat.id);
      }
      setChatID(chat.id);
      setCurrentTab("chat");
      setLastOpenedChatID(chat.id);
      setChatTitle(chat.title);
      setDefaultEditingIndex(-1);
      if (historyState?.search) {
        setShouldScrollToMessage(Date.now());
      }
    },
    [
      setChatID,
      setLastOpenedChatID,
      setChatTitle,
      setDefaultEditingIndex,
      setShouldScrollToMessage,
    ],
  );
  return {
    isFirstMessageLink,
    clearFirstMessageQuery,
    verifyLicense,
    openChat,
    chatActions,
    isLicenseRequired,
    isCloudLoginOpen,
    workspaceData,
    getChatData,
  };
}
