import type { Dispatch, SetStateAction } from "react";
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
import type { Agent, HostConfig, LicensePayload } from "../../../shared/types";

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
  autoArchiveOldChats: string | number;
  autoDeleteArchivedChats: string | number;
  setDeletedMemoryIDs: (
    nextStateOrUpdater: string[] | ((previousState: string[]) => string[]),
  ) => void;
  temporaryChatStoreRef: { current: any };
  chatID: string;
  chatStoreRef: { current: any };
  cloudTokenPayload: Record<string, any> | null;
  currentTab: string;
  extensionURLs: string[];
  findCharacterByID: (agent: Agent) => void;
  isLandingPageOpen: boolean;
  getChatStore: (...args: any[]) => any;
  hasValidActiveProvider: boolean;
  hostConfig: HostConfig;
  initialChatIdRef: { current: any };
  isDarkMode: boolean;
  isManagedSignedInUser: boolean;
  lastOpenedChatID: string | null | undefined;
  lastVerifiedToken: string | Uint8Array<ArrayBufferLike>;
  licenseKey: string;
  licensePayload: LicensePayload;
  licenseVerified: boolean | null;
  router: Record<string, any>;
  loadUser: () => Promise<any>;
  query: string;
  mountedChatsRef: { current: any };
  registerHandler: (handler: { id: string; handler: () => void }) => void;
  remindBackupDone: boolean;
  reopenPreviousChat: boolean;
  requiresManagedProvider: boolean;
  scheduleSync: () => void;
  serverHostConfig: HostConfig;
  setActivatePlugins: (nextStateOrUpdater: boolean | ((previousState: boolean) => boolean)) => void;
  setChatID: Dispatch<SetStateAction<string>>;
  setChatUniqeTags: (value: any) => void;
  setChats: Dispatch<SetStateAction<Chat[]>>;
  setChatsLoaded: Dispatch<SetStateAction<boolean>>;
  setCurrentTab: Dispatch<SetStateAction<string>>;
  setDefaultEditingIndex: Dispatch<SetStateAction<number>>;
  setDeletedChatIDs: (
    nextStateOrUpdater: string[] | ((previousState: string[]) => string[]),
  ) => void;
  setEnabledPluginsMap: (value: any) => void;
  setIsWorkspaceReady: Dispatch<SetStateAction<boolean>>;
  setIsPluginImportDialogOpen: (value: boolean) => void;
  setIsSkillUploaderOpen: (value: boolean) => void;
  setIsServerLicenseExpired: Dispatch<SetStateAction<boolean>>;
  setAreThirdPartyCookiesBlocked: Dispatch<SetStateAction<boolean>>;
  setOpenBuy: (value: boolean) => void;
  setIsInsecureOrigin: Dispatch<SetStateAction<boolean>>;
  setIsLandingPageOpen: (value: boolean) => void;
  setIsSyncScreenOpen: (value: boolean) => void;
  setIsInitialSyncDone: Dispatch<SetStateAction<boolean>>;
  setIsLicenseKeyDialogOpen: (value: boolean) => void;
  setHostConfig: Dispatch<any>;
  setInitialGithubUrl: Dispatch<any>;
  setIsUnsyncedChatsDialogOpen: (value: boolean) => void;
  setIsForkingChat: Dispatch<SetStateAction<boolean>>;
  setIsBackupReminderOpen: (value: boolean) => void;
  setIsImportAgentsDialogOpen: (value: boolean) => void;
  setIsExitIntentDialogOpen: (value: boolean) => void;
  setLastOpenedChatID: (value: string) => void;
  setLastVerifiedToken: (value: string) => void;
  setLicenseError: Dispatch<any>;
  setLicenseKey: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
  setLicensePayload: Dispatch<any>;
  setLicenseVerified: (value: any) => void;
  setSentFirstMessage: (
    nextStateOrUpdater: boolean | ((previousState: boolean) => boolean),
  ) => void;
  setShouldScrollToMessage: (value: any) => void;
  setShowFirstMsgTooltip: Dispatch<SetStateAction<boolean>>;
  setShowNotification: Dispatch<SetStateAction<boolean>>;
  setCharacterFromLink: Dispatch<any>;
  setForkError: Dispatch<any>;
  setChatTitle: (value: any) => void;
  setThemeMode: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
  setUserMemories: (memoriesOrUpdater: (currentMemories: any[]) => any) => Promise<any>;
  setViewArchivedChats: Dispatch<SetStateAction<boolean>>;
  characterFromLink: any;
  syncEventRef: { current: any };
  syncInitiatedOnDevice: boolean;
  unsubscribe: () => void;
  user: Record<string, any> | undefined | null;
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
    ? hostConfig?.sidebarColorHue!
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
    (chat: Chat, historyState?: any, { replaceURL = true }: { replaceURL?: boolean } = {}) => {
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
