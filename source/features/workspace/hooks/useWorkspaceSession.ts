import type { Chat } from "../../../shared/types";
import {
  useResetOpenAIProxyAt,
  useCurrentCompletionEndpoint,
} from "../../providers/providerPreferences.ts";
import { useSidebarColorHue } from "../../settings/appearancePreferences.ts";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../../shared/utils/colors.ts";
import { useCallback, useEffect, useState } from "react";
import { useWorkspaceData } from "./useWorkspaceData.ts";
import Cookies from "js-cookie";
import { useWorkspaceChatActions } from "./useWorkspaceChatActions.ts";
import { useMountEffect } from "../../../shared/hooks/useMountEffect.ts";
import { startWorkspace } from "../startup/startWorkspace.ts";
import { setUser } from "@sentry/browser";
import { useLandingPageCheck } from "./useLandingPageCheck.ts";
import { useLicenseCheck } from "./useLicenseCheck.ts";
import { useWorkspacePageEffects } from "./useWorkspacePageEffects.ts";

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
}: {
  autoArchiveOldChats: any;
  autoDeleteArchivedChats: any;
  setDeletedMemoryIDs: (value: any) => void;
  temporaryChatStoreRef: { current: any };
  chatID: string;
  chatStoreRef: { current: any };
  cloudTokenPayload: any;
  currentTab: string;
  extensionURLs: any;
  findCharacterByID: any;
  isLandingPageOpen: boolean;
  getChatStore: (...args: any[]) => any;
  hasValidActiveProvider: boolean;
  hostConfig: any;
  initialChatIdRef: { current: any };
  isDarkMode: boolean;
  isManagedSignedInUser: boolean;
  lastOpenedChatID: any;
  lastVerifiedToken: any;
  licenseKey: string;
  licensePayload: any;
  licenseVerified: any;
  router: any;
  loadUser: (...args: any[]) => any;
  query: any;
  mountedChatsRef: { current: any };
  registerHandler: any;
  remindBackupDone: any;
  reopenPreviousChat: any;
  requiresManagedProvider: any;
  scheduleSync: (...args: any[]) => any;
  serverHostConfig: any;
  setActivatePlugins: (value: any) => void;
  setChatID: (value: any) => void;
  setChatUniqeTags: (value: any) => void;
  setChats: (value: any) => void;
  setChatsLoaded: (value: any) => void;
  setCurrentTab: (value: any) => void;
  setDefaultEditingIndex: (value: any) => void;
  setDeletedChatIDs: (value: any) => void;
  setEnabledPluginsMap: (value: any) => void;
  setIsWorkspaceReady: (value: any) => void;
  setIsPluginImportDialogOpen: (value: any) => void;
  setIsSkillUploaderOpen: (value: any) => void;
  setIsServerLicenseExpired: (value: any) => void;
  setAreThirdPartyCookiesBlocked: (value: any) => void;
  setOpenBuy: (value: any) => void;
  setIsInsecureOrigin: (value: any) => void;
  setIsLandingPageOpen: (value: any) => void;
  setIsSyncScreenOpen: (value: any) => void;
  setIsInitialSyncDone: (value: any) => void;
  setIsLicenseKeyDialogOpen: (value: any) => void;
  setHostConfig: (value: any) => void;
  setInitialGithubUrl: (value: any) => void;
  setIsUnsyncedChatsDialogOpen: (value: any) => void;
  setIsForkingChat: (value: any) => void;
  setIsBackupReminderOpen: (value: any) => void;
  setIsImportAgentsDialogOpen: (value: any) => void;
  setIsExitIntentDialogOpen: (value: any) => void;
  setLastOpenedChatID: (value: any) => void;
  setLastVerifiedToken: (value: any) => void;
  setLicenseError: (value: any) => void;
  setLicenseKey: (value: any) => void;
  setLicensePayload: (value: any) => void;
  setLicenseVerified: (value: any) => void;
  setSentFirstMessage: (value: any) => void;
  setShouldScrollToMessage: (value: any) => void;
  setShowFirstMsgTooltip: (value: any) => void;
  setShowNotification: (value: any) => void;
  setCharacterFromLink: (value: any) => void;
  setForkError: (value: any) => void;
  setChatTitle: (value: any) => void;
  setThemeMode: (value: any) => void;
  setUserMemories: (value: any) => void;
  setViewArchivedChats: (value: any) => void;
  characterFromLink: any;
  syncEventRef: { current: any };
  syncInitiatedOnDevice: any;
  unsubscribe: any;
  user: any;
  hasSyncedBefore: boolean;
  viewArchivedChats: boolean;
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
    async (targetChatID: string) => await chatStoreRef.current.getChatData(targetChatID),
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
    const user: Record<string, any> = {};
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
    (chat: any, historyState: any, { replaceURL = true }: { replaceURL?: boolean } = {}) => {
      if (replaceURL) {
        window.history.replaceState(historyState, undefined as any, "#chat=" + chat.id);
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
