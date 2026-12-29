import type { WorkspaceDialogs } from "./useWorkspaceDialogState.ts";
import type { WorkspaceLicense } from "./useWorkspaceLicenseState.ts";
import type { WorkspaceChatState } from "./useWorkspaceChatState.ts";
import type { WorkspaceAccount } from "./useWorkspaceAccount.ts";
import { type Dispatch, type SetStateAction, useCallback, useEffect, useState } from "react";
import type { Chat, Agent, HostConfig } from "../../../shared/types";
import {
  useResetOpenAIProxyAt,
  useCurrentCompletionEndpoint,
} from "../../providers/providerPreferences.ts";
import { useSidebarColorHue } from "../../settings/appearancePreferences.ts";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../../shared/utils/colors.ts";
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
  dialogs,
  license,
  chatState,
  account,
  setDeletedMemoryIDs,
  extensionURLs,
  findCharacterByID,
  hasValidActiveProvider,
  hostConfig,
  isDarkMode,
  router,
  query,
  registerHandler,
  remindBackupDone,
  requiresManagedProvider,
  serverHostConfig,
  setActivatePlugins,
  setEnabledPluginsMap,
  setIsWorkspaceReady,
  setAreThirdPartyCookiesBlocked,
  setIsInsecureOrigin,
  setHostConfig,
  setInitialGithubUrl,
  setShowFirstMsgTooltip,
  setShowNotification,
  setCharacterFromLink,
  setThemeMode,
  setUserMemories,
  characterFromLink,
  unsubscribe,
}: {
  dialogs: WorkspaceDialogs;
  license: WorkspaceLicense;
  chatState: WorkspaceChatState;
  account: WorkspaceAccount;
  setDeletedMemoryIDs: (
    nextStateOrUpdater: string[] | ((previousState: string[]) => string[]),
  ) => void;
  extensionURLs: string[];
  findCharacterByID: (agentID: string) => any;
  hasValidActiveProvider: boolean;
  hostConfig: HostConfig;
  isDarkMode: boolean;
  router: Record<string, any>;
  query: string;
  registerHandler: (handler: { id: string; handler: () => void }) => void;
  remindBackupDone: boolean;
  requiresManagedProvider: boolean;
  serverHostConfig: HostConfig;
  setActivatePlugins: (nextStateOrUpdater: boolean | ((previousState: boolean) => boolean)) => void;
  setEnabledPluginsMap: (value: any) => void;
  setIsWorkspaceReady: Dispatch<SetStateAction<boolean>>;
  setAreThirdPartyCookiesBlocked: Dispatch<SetStateAction<boolean>>;
  setIsInsecureOrigin: Dispatch<SetStateAction<boolean>>;
  setHostConfig: Dispatch<any>;
  setInitialGithubUrl: Dispatch<any>;
  setShowFirstMsgTooltip: Dispatch<SetStateAction<boolean>>;
  setShowNotification: Dispatch<SetStateAction<boolean>>;
  setCharacterFromLink: Dispatch<any>;
  setThemeMode: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
  setUserMemories: (memoriesOrUpdater: (currentMemories: any[]) => any) => Promise<any>;
  characterFromLink: any;
  unsubscribe: () => void;
}) {
  const {
    isLandingPageOpen,
    setIsPluginImportDialogOpen,
    setIsSkillUploaderOpen,
    setOpenBuy,
    setIsLandingPageOpen,
    setIsSyncScreenOpen,
    setIsLicenseKeyDialogOpen,
    setIsUnsyncedChatsDialogOpen,
    setIsBackupReminderOpen,
    setIsImportAgentsDialogOpen,
    setIsExitIntentDialogOpen,
  } = dialogs;
  const {
    lastVerifiedToken,
    licenseKey,
    licensePayload,
    licenseVerified,
    setIsServerLicenseExpired,
    setLastVerifiedToken,
    setLicenseError,
    setLicenseKey,
    setLicensePayload,
    setLicenseVerified,
  } = license;
  const {
    autoArchiveOldChats,
    autoDeleteArchivedChats,
    temporaryChatStoreRef,
    chatID,
    chatStoreRef,
    currentTab,
    getChatStore,
    initialChatIdRef,
    lastOpenedChatID,
    mountedChatsRef,
    reopenPreviousChat,
    setChatID,
    setChatUniqeTags,
    setChats,
    setChatsLoaded,
    setCurrentTab,
    setDefaultEditingIndex,
    setDeletedChatIDs,
    setIsForkingChat,
    setLastOpenedChatID,
    setSentFirstMessage,
    setShouldScrollToMessage,
    setForkError,
    setChatTitle,
    setViewArchivedChats,
    viewArchivedChats,
  } = chatState;
  const {
    cloudTokenPayload,
    isManagedSignedInUser,
    loadUser,
    scheduleSync,
    setIsInitialSyncDone,
    syncEventRef,
    syncInitiatedOnDevice,
    user,
    hasSyncedBefore,
  } = account;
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
    chatState,
    account,
    setDeletedMemoryIDs,
    isDarkMode,
    setUserMemories,
    sidebarColorHue,
  });
  const remindBackup = useCallback(() => {
    const cloudToken = Cookies.get("typingmindcloud_token");
    if (licenseVerified && hasValidActiveProvider && !remindBackupDone && !cloudToken) {
      openBackupReminder();
    }
  }, [licenseVerified, remindBackupDone, hasValidActiveProvider]);
  const chatActions = useWorkspaceChatActions({
    chatState,
    account,
    mergeUpdatedChats: workspaceData.mergeUpdatedChats,
    setChatsArchived: workspaceData.setChatsArchived,
    refreshChats: workspaceData.refreshChats,
    remindBackup,
    findCharacterByID,
    requiresManagedProvider,
    setCharacterFromLink,
  });
  useMountEffect(() =>
    startWorkspace({
      dialogs,
      license,
      chatState,
      account,
      archiveChats: chatActions.archiveChats,
      isFirstMessageLink,
      applyLicenseToken,
      refreshLicenseStatus,
      verifyLicense,
      reloadIfSignedOut,
      openChat,
      refreshChats: workspaceData.refreshChats,
      deleteChatsByIDs: chatActions.handleDeleteChatsByIDs,
      extensionURLs,
      hostConfig,
      query,
      resetOpenAIProxyAt,
      serverHostConfig,
      setActivatePlugins,
      setCurrentCompletionEndpoint,
      setEnabledPluginsMap,
      setIsWorkspaceReady,
      setAreThirdPartyCookiesBlocked,
      setIsInsecureOrigin,
      setHostConfig,
      setInitialGithubUrl,
      setResetOpenAIProxyAt,
      setShowFirstMsgTooltip,
      setShowNotification,
      setThemeMode,
    }),
  );
  const isFirstMessageLink = () =>
    !!new URLSearchParams(window.location.search).get("send-first-message");
  useWorkspacePageEffects({
    dialogs,
    license,
    chatState,
    account,
    isFirstMessageLink,
    workspaceData,
    hostConfig,
    query,
    characterFromLink,
    findCharacterByID,
    setCharacterFromLink,
    router,
    isDarkMode,
    unsubscribe,
    registerHandler,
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
  useLandingPageCheck({ dialogs, license, hostConfig });
  const { applyLicenseToken, refreshLicenseStatus, verifyLicense } = useLicenseCheck({
    dialogs,
    license,
    account,
    serverHostConfig,
  });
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
    (
      chat: Chat,
      historyState?: { search: string },
      { replaceURL = true }: { replaceURL?: boolean } = {},
    ) => {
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
  };
}
