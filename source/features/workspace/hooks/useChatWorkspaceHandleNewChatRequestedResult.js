import { getOrAssignAbVariant } from "../../marketing/getOrAssignAbVariant.js";
import { AB_LANDING_CTA_KEY } from "../../marketing/experimentKeys.js";
import {
  useResetOpenAIProxyAt,
  useCurrentCompletionEndpoint,
} from "../../providers/providerPreferences.js";
import { useSidebarColorHue } from "../../settings/appearancePreferences.js";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../../shared/utils/colors.js";
import { verifyLicenseToken } from "../../account/license.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { useChatWorkspaceRecord } from "./useChatWorkspaceRecord.js";
import Cookies from "js-cookie";
import { useChatWorkspaceHandleNewChatRequested } from "./useChatWorkspaceHandleNewChatRequested.js";
import { useMountEffect } from "../../../shared/hooks/useMountEffect.js";
import { chatWorkspaceMountEffect } from "../actions/chatWorkspaceMountEffect.js";
import { chatWorkspaceEffect } from "../actions/chatWorkspaceEffect.js";
import { isOwnAppUrl } from "../../../services/browser/RuntimeEnvironment.js";
import { trackVercelEvent } from "../../account/accountHelpers.js";
import {
  resolveStoredLocale,
  detectBrowserLocale,
  syncSiteLocaleCookie,
} from "../../../i18n/LocaleCookie.js";
import { i18n } from "@lingui/core";
import { interval } from "../actions/interval.js";
import { setUser } from "@sentry/browser";
import { loadLocale } from "../../../i18n/Localization.js";

export function useChatWorkspaceHandleNewChatRequestedResult({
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
  isLandingPageOpen,
  getChatController,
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
  list,
  loadUser,
  query,
  ref,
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
  setDefaultEdittingIndex,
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
  setOpenLicenseKey,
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
  setText,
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
  const [currentCompletionEndpoint, setCurrentCompletionEndpoint] =
    useCurrentCompletionEndpoint("https://api.openai.com/v1/chat/completions");
  const [isCloudLoginOpen, setIsCloudLoginOpen] = useState(false);
  const isLicenseRequired =
    !isLandingPageOpen &&
    (hostConfig.hosted
      ? hostConfig.requireLicenseKey
      : licenseVerified === false);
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
    if (
      licenseVerified &&
      hasValidActiveProvider &&
      !remindBackupDone &&
      !cloudToken
    ) {
      openBackupReminder();
    }
  }, [licenseVerified, remindBackupDone, hasValidActiveProvider]);
  const chatActions = useChatWorkspaceHandleNewChatRequested({
    recordResultCallback: workspaceData.recordResultCallback,
    setChatsArchived: workspaceData.setChatsArchived,
    refreshChats: workspaceData.refreshChats,
    remindBackup,
    chatControllersRef,
    chatID,
    chatStoreRef,
    findCharacterByID,
    getChatController,
    initialChatIdRef,
    requiresManagedProvider,
    scheduleSync,
    setChatID,
    setCurrentTab,
    setDefaultEdittingIndex,
    setDeletedChatIDs,
    setIsForkingChat,
    setLastOpenedChatID,
    setSentFirstMessage,
    setCharacterFromLink,
    setForkError,
    setText,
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
      interval: interval2,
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
        ref,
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
        list.replace({
          pathname: list.pathname,
          query: {
            ...rest,
          },
        });
      }
    }
  }, [
    query,
    characterFromLink,
    findCharacterByID,
    list,
    hostConfig.loginRequired,
  ]);
  useEffect(() => {
    Object.entries(workspaceData.record).forEach(
      ([key, recordResultRecordEntry]) => {
        document.body.style.setProperty(key, recordResultRecordEntry);
      },
    );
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
  useEffect(() => {
    if (hostConfig.managed || hostConfig.hosted) {
      setIsSkillUploaderOpen(true);
      return;
    }
    if (licenseVerified !== null) {
      if (licenseVerified === true) {
        setIsSkillUploaderOpen(true);
        return;
      }
      setTimeout(() => {
        const uRLSearchParams = new URLSearchParams(window.location.search);
        if (
          uRLSearchParams.get("thankyou") ||
          uRLSearchParams.get("paddle_transaction_id") ||
          window.location.hash === "#thankyou" ||
          window.__STOP_LANDING_PAGE
        ) {
          setIsSkillUploaderOpen(true);
          return;
        }
        if (window.location.hash === "#show-license") {
          setIsSkillUploaderOpen(true);
          setOpenLicenseKey(true);
        } else {
          const handleTrackVercelEvent = () => {
            const orAssignAbVariant = getOrAssignAbVariant(AB_LANDING_CTA_KEY);
            setIsLandingPageOpen(true);
            trackVercelEvent("show-landing-page", {
              [AB_LANDING_CTA_KEY]: orAssignAbVariant,
            });
          };
          if (
            !(isOwnAppUrl(window.location.origin) && !resolveStoredLocale())
          ) {
            handleTrackVercelEvent();
            return;
          }
          const detectBrowserLocaleResult = detectBrowserLocale();
          syncSiteLocaleCookie(detectBrowserLocaleResult);
          if (detectBrowserLocaleResult === i18n.locale) {
            handleTrackVercelEvent();
            return;
          }
          loadLocale(detectBrowserLocaleResult)
            .then(() => {
              document.documentElement.setAttribute("lang", i18n.locale);
            })
            .finally(handleTrackVercelEvent);
        }
      }, 500);
    }
  }, [hostConfig, licenseVerified]);
  const getChatData = useCallback(
    async (targetChatID) =>
      await chatStoreRef.current.getChatData(targetChatID),
    [],
  );
  const hasSendFirstMessage = () =>
    !!new URLSearchParams(window.location.search).get("send-first-message");
  const clearFirstMessageQuery = useCallback(() => {
    const { "send-first-message": firstMessage, ...query } = list.query;
    list.push(
      {
        pathname: list.pathname,
        query,
      },
      undefined,
      {
        shallow: true,
      },
    );
  }, [list]);
  const applyLicenseToken = async (lastVerifiedToken) => {
    setLastVerifiedToken(lastVerifiedToken);
    setLicensePayload(await verifyLicenseToken(lastVerifiedToken));
  };
  const refreshLicenseStatus = useCallback(async () => {
    if (
      serverHostConfig?.managed === true &&
      !serverHostConfig?.requireLicenseKey &&
      user &&
      user.externalUserID === "anonymous"
    ) {
      setLicenseVerified(true);
      return;
    }
    if (!lastVerifiedToken && !serverHostConfig?.licenseToken) {
      setLicenseVerified(false);
      setLicensePayload(null);
      return;
    }
    try {
      const licensePayload = await verifyLicenseToken(
        serverHostConfig?.licenseToken || lastVerifiedToken,
      );
      setLicensePayload(licensePayload);
      setLicenseVerified(true);
      if (
        serverHostConfig?.managed === true &&
        !serverHostConfig?.requireLicenseKey &&
        user &&
        !serverHostConfig.licenseToken
      ) {
        const exp = licensePayload?.payload?.exp;
        if (exp) {
          const daysLeft = Math.floor((exp - Date.now() / 1e3) / 86400);
          console.warn(
            `License verification failed. Current expiration date: ${daysLeft} days. `,
          );
          if (daysLeft < 3) {
            setIsServerLicenseExpired(true);
          }
        }
      }
    } catch (error) {
      console.error("verifyLastSavedToken failed:", error);
      setLicenseVerified(false);
      setLicensePayload(null);
      if (
        !(
          serverHostConfig?.managed !== true ||
          serverHostConfig?.requireLicenseKey ||
          !user ||
          serverHostConfig.licenseToken
        )
      ) {
        setIsServerLicenseExpired(true);
      }
    }
  }, [
    lastVerifiedToken,
    setLicenseVerified,
    setLicensePayload,
    serverHostConfig,
    user,
    setIsServerLicenseExpired,
  ]);
  const interval2 = useCallback(
    (licenseKey) =>
      interval(
        {
          refreshLicenseStatus,
          setOpenLicenseKey,
          setLastVerifiedToken,
          setLicenseError,
          setLicenseKey,
          setLicensePayload,
          setLicenseVerified,
        },
        licenseKey,
      ),
    [
      setLicenseVerified,
      setLicenseError,
      setLicensePayload,
      setLicenseKey,
      setLastVerifiedToken,
      refreshLicenseStatus,
    ],
  );
  const nowRef = useRef(Date.now());
  useEffect(() => {
    if (
      (serverHostConfig?.managed === true &&
        !serverHostConfig?.requireLicenseKey) ||
      !licenseKey
    )
      return;
    const interval = () => {
      nowRef.current = Date.now();
      interval2(licenseKey);
    };
    const intervalID = setInterval(interval, 36e5);
    const handleVisibilitychange = () => {
      const amount = Date.now() - nowRef.current;
      if (document.visibilityState === "visible" && amount >= 6e5) {
        interval();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilitychange);
    return () => {
      clearInterval(intervalID);
      document.removeEventListener("visibilitychange", handleVisibilitychange);
    };
  }, [
    licenseKey,
    interval2,
    serverHostConfig?.managed,
    serverHostConfig?.requireLicenseKey,
  ]);
  useEffect(() => {
    workspaceData.verifyLicenseKeyRef.current = () => {
      if (!lastVerifiedToken && licenseKey) {
        interval2(licenseKey);
      }
    };
  }, [lastVerifiedToken, licenseKey, interval2]);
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
        window.history.replaceState(
          historyState,
          undefined,
          "#chat=" + chat.id,
        );
      }
      setChatID(chat.id);
      setCurrentTab("chat");
      setLastOpenedChatID(chat.id);
      setText(chat.title);
      setDefaultEdittingIndex(-1);
      if (historyState?.search) {
        setShouldScrollToMessage(Date.now());
      }
    },
    [
      setChatID,
      setLastOpenedChatID,
      setText,
      setDefaultEdittingIndex,
      setShouldScrollToMessage,
    ],
  );
  return {
    hasSendFirstMessage,
    clearFirstMessageQuery,
    interval: interval2,
    openChat,
    chatActions,
    isLicenseRequired,
    isCloudLoginOpen,
    recordResult: workspaceData,
    getChatData,
  };
}
