import {
  useResetOpenAIProxyAt,
  useCurrentCompletionEndpoint,
} from "../../providers/providerPreferences.js";
import { useSidebarColorHue } from "../../settings/appearancePreferences.js";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../../shared/utils/colors.js";
import { useCallback, useEffect, useState } from "react";
import { useChatWorkspaceRecord } from "./useChatWorkspaceRecord.js";
import Cookies from "js-cookie";
import { useChatWorkspaceHandleNewChatRequested } from "./useChatWorkspaceHandleNewChatRequested.js";
import { useMountEffect } from "../../../shared/hooks/useMountEffect.js";
import { chatWorkspaceMountEffect } from "../actions/chatWorkspaceMountEffect.js";
import { chatWorkspaceEffect } from "../actions/chatWorkspaceEffect.js";
import { isOwnAppUrl } from "../../../services/browser/RuntimeEnvironment.js";
import { setUser } from "@sentry/browser";
import { useLandingPageCheck } from "./useLandingPageCheck.js";
import { useLicenseCheck } from "./useLicenseCheck.js";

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
  const workspaceData = useChatWorkspaceRecord({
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
  const chatActions = useChatWorkspaceHandleNewChatRequested({
    recordResultCallback: workspaceData.recordResultCallback,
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
    chatWorkspaceMountEffect({
      autoArchiveOldChats,
      autoDeleteArchivedChats,
      archiveChats: chatActions.archiveChats,
      hasSendFirstMessage,
      applyLicenseToken,
      refreshLicenseStatus,
      interval: verifyLicense,
      reloadIfSignedOut,
      openChat,
      recordResultCallback: workspaceData.refreshChats,
      handleDeleteChatsByIDs: chatActions.handleDeleteChatsByIDs,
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
  useEffect(
    () =>
      chatWorkspaceEffect({
        hasSendFirstMessage,
        recordResultCallback: workspaceData.refreshChats,
        mountedChatsRef,
        recordResultRef: workspaceData.verifyLicenseKeyRef,
        setIsSyncScreenOpen,
        setIsInitialSyncDone,
        syncEventRef,
        syncInitiatedOnDevice,
      }),
    [workspaceData.refreshChats, syncEventRef, syncInitiatedOnDevice],
  );
  useEffect(() => {
    if (!hostConfig.loginRequired && query.agent && !characterFromLink) {
      const { agent, ...rest } = query;
      const characterByID = findCharacterByID(agent);
      if (characterByID) {
        setCharacterFromLink(characterByID);
        router.replace({
          pathname: router.pathname,
          query: {
            ...rest,
          },
        });
      }
    }
  }, [query, characterFromLink, findCharacterByID, router, hostConfig.loginRequired]);
  useEffect(() => {
    Object.entries(workspaceData.record).forEach(([key, recordResultRecordEntry]) => {
      document.body.style.setProperty(key, recordResultRecordEntry);
    });
  }, [workspaceData.record]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentTab]);
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);
  useEffect(() => {
    if (licenseVerified !== null) {
      if (licenseVerified || hostConfig?.managed) {
        unsubscribe();
      } else {
        registerHandler({
          id: "openModal",
          handler: () => {
            if (!window.document.getElementById("headlessui-portal-root")) {
              if (licenseVerified || hostConfig?.managed) {
                unsubscribe();
              } else if (isOwnAppUrl(window.location.origin)) {
                setIsExitIntentDialogOpen(true);
              }
            }
          },
        });
      }
    }
  }, [licenseVerified, hostConfig, registerHandler, unsubscribe]);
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
  const hasSendFirstMessage = () =>
    !!new URLSearchParams(window.location.search).get("send-first-message");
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
    hasSendFirstMessage,
    clearFirstMessageQuery,
    interval: verifyLicense,
    openChat,
    chatActions,
    isLicenseRequired,
    isCloudLoginOpen,
    recordResult: workspaceData,
    getChatData,
  };
}
