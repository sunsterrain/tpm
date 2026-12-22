import {
  p$,
  useResetOpenAIProxyAt,
  useCurrentCompletionEndpoint,
  getOrAssignAbVariant,
  AB_LANDING_CTA_KEY,
} from "../../ChatPage.jsx";
import {
  DEFAULT_SIDEBAR_COLOR_HUE,
  verifyLicenseToken,
} from "../../ChatUtilities.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { useChatWorkspaceRecord } from "./useChatWorkspaceRecord.jsx";
import Cookies from "js-cookie";
import { useChatWorkspaceHandleNewChatRequested } from "./useChatWorkspaceHandleNewChatRequested.jsx";
import { useMountEffect } from "../../ui/MountEffectHook.jsx";
import { chatWorkspaceMountEffect } from "../ChatWorkspaceHandlers/chatWorkspaceMountEffect.jsx";
import { chatWorkspaceEffect } from "../ChatWorkspaceHandlers/chatWorkspaceEffect.jsx";
import { isOwnAppUrl } from "../../state/RuntimeEnvironment.jsx";
import { trackVercelEvent } from "../../Account.jsx";
import {
  resolveStoredLocale,
  detectBrowserLocale,
  syncSiteLocaleCookie,
} from "../../LocaleCookie.jsx";
import { i18n } from "@lingui/core";
import { interval } from "../ChatWorkspaceHandlers/verifyLicensePeriodically.jsx";
import { setUser } from "@sentry/browser";
import "./useChatWorkspacePart.jsx";
import "./useChatWorkspaceHandleExportChats.jsx";
import { loadLocale } from "../../Localization.jsx";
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
  chatWorkspaceViewFlag,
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
  setIsOpen10: setIsOpen,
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
  setState3: setState,
  setState4,
  setText,
  setThemeMode,
  setUserMemories,
  setViewArchivedChats,
  chatWorkspaceViewState,
  syncEventRef,
  syncInitiatedOnDevice,
  unsubscribe,
  user,
  value9,
  viewArchivedChats,
}) {
  const [value11] = p$(DEFAULT_SIDEBAR_COLOR_HUE);
  const [resetOpenAIProxyAt, setResetOpenAIProxyAt] = useResetOpenAIProxyAt(0);
  const [currentCompletionEndpoint, setCurrentCompletionEndpoint] =
    useCurrentCompletionEndpoint("https://api.openai.com/v1/chat/completions");
  const [isOpen, setIsOpen13] = useState(false);
  const isMissing2 =
    !chatWorkspaceViewFlag &&
    (hostConfig.hosted
      ? hostConfig.requireLicenseKey
      : licenseVerified === false);
  const sidebarColorHue = Number.isInteger(hostConfig?.sidebarColorHue)
    ? hostConfig?.sidebarColorHue
    : value11;
  const recordResult = useChatWorkspaceRecord({
    setDeletedMemoryIDs,
    chatStoreRef,
    isDarkMode,
    scheduleSync,
    setChatUniqeTags2: setChatUniqeTags,
    setChats,
    setChatsLoaded,
    setUserMemories,
    sidebarColorHue,
    viewArchivedChats,
  });
  const callback6 = useCallback(() => {
    const cloudToken = Cookies.get("typingmindcloud_token");
    if (
      licenseVerified &&
      hasValidActiveProvider &&
      !remindBackupDone &&
      !cloudToken
    ) {
      callback14();
    }
  }, [licenseVerified, remindBackupDone, hasValidActiveProvider]);
  const handleNewChatRequestedResult = useChatWorkspaceHandleNewChatRequested({
    recordResultCallback: recordResult.callback3,
    recordResultCallback2: recordResult.callback4,
    recordResultCallback3: recordResult.callback5,
    callback6,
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
    setIsOpen12,
    setLastOpenedChatID,
    setSentFirstMessage2: setSentFirstMessage,
    setState3: setState,
    setState4,
    setText,
    setViewArchivedChats,
  });
  useMountEffect(() =>
    chatWorkspaceMountEffect({
      autoArchiveOldChats,
      autoDeleteArchivedChats,
      callback10: handleNewChatRequestedResult.callback10,
      hasSendFirstMessage,
      callback17,
      callback18,
      interval: interval2,
      callback20,
      callback21,
      recordResultCallback: recordResult.callback5,
      callback9: handleNewChatRequestedResult.callback9,
      chatStoreRef,
      extensionURLs,
      hostConfig,
      isMissing,
      lastOpenedChatID,
      licenseKey4: licenseKey,
      query,
      reopenPreviousChat,
      resetOpenAIProxyAt,
      scheduleSync,
      serverHostConfig,
      setActivatePlugins2: setActivatePlugins,
      setChatID,
      setCurrentCompletionEndpoint,
      setEnabledPluginsMap5: setEnabledPluginsMap,
      setFlag,
      setFlag13,
      setFlag19,
      setFlag2,
      setFlag20,
      setHostConfig,
      setInitialGithubUrl,
      setIsOpen10: setIsOpen,
      setIsOpen8,
      setResetOpenAIProxyAt,
      setShowFirstMsgTooltip,
      setShowNotification,
      setThemeMode,
      value9,
    }),
  );
  useEffect(
    () =>
      chatWorkspaceEffect({
        hasSendFirstMessage,
        recordResultCallback: recordResult.callback5,
        ref,
        recordResultRef: recordResult.ref3,
        setFlag23,
        setFlag24,
        syncEventRef,
        syncInitiatedOnDevice,
      }),
    [recordResult.callback5, syncEventRef, syncInitiatedOnDevice],
  );
  useEffect(() => {
    if (!hostConfig.loginRequired && query.agent && !chatWorkspaceViewState) {
      const { agent, ...rest } = query;
      const characterByID = findCharacterByID(agent);
      if (characterByID) {
        setState(characterByID);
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
    chatWorkspaceViewState,
    findCharacterByID,
    list,
    hostConfig.loginRequired,
  ]);
  useEffect(() => {
    Object.entries(recordResult.record).forEach(
      ([key, recordResultRecordEntry]) => {
        document.body.style.setProperty(key, recordResultRecordEntry);
      },
    );
  }, [recordResult.record]);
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
                setIsOpen9(true);
              }
            }
          },
        });
      }
    }
  }, [licenseVerified, hostConfig, registerHandler, unsubscribe]);
  const callback14 = () => {
    if (
      [
        "https://setapp.typingcloud.com",
        "https://www.typingmind.com",
        "http://localhost:8151",
      ].includes(window.location.origin)
    ) {
      setIsOpen2(true);
    }
  };
  useEffect(() => {
    if (hostConfig.managed || hostConfig.hosted) {
      setFlag14(true);
      return;
    }
    if (licenseVerified !== null) {
      if (licenseVerified === true) {
        setFlag14(true);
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
          setFlag14(true);
          return;
        }
        if (window.location.hash === "#show-license") {
          setFlag14(true);
          setFlag3(true);
        } else {
          const handleTrackVercelEvent = () => {
            const orAssignAbVariant = getOrAssignAbVariant(AB_LANDING_CTA_KEY);
            setFlag22(true);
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
    async (value) => await chatStoreRef.current.getChatData(value),
    [],
  );
  const hasSendFirstMessage = () =>
    !!new URLSearchParams(window.location.search).get("send-first-message");
  const callback16 = useCallback(() => {
    const { "send-first-message": value, ...query } = list.query;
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
  const callback17 = async (lastVerifiedToken) => {
    setLastVerifiedToken(lastVerifiedToken);
    setLicensePayload(await verifyLicenseToken(lastVerifiedToken));
  };
  const callback18 = useCallback(async () => {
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
          const value = Math.floor((exp - Date.now() / 1e3) / 86400);
          console.warn(
            `License verification failed. Current expiration date: ${value} days. `,
          );
          if (value < 3) {
            setFlag15(true);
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
        setFlag15(true);
      }
    }
  }, [
    lastVerifiedToken,
    setLicenseVerified,
    setLicensePayload,
    serverHostConfig,
    user,
    setFlag15,
  ]);
  const interval2 = useCallback(
    (licenseKey) =>
      interval(
        {
          callback18,
          setFlag3,
          setLastVerifiedToken,
          setLicenseError,
          setLicenseKey4: setLicenseKey,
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
      callback18,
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
    const setIntervalResult = setInterval(interval, 36e5);
    const handleVisibilitychange = () => {
      const amount = Date.now() - nowRef.current;
      if (document.visibilityState === "visible" && amount >= 6e5) {
        interval();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilitychange);
    return () => {
      clearInterval(setIntervalResult);
      document.removeEventListener("visibilitychange", handleVisibilitychange);
    };
  }, [
    licenseKey,
    interval2,
    serverHostConfig?.managed,
    serverHostConfig?.requireLicenseKey,
  ]);
  useEffect(() => {
    recordResult.ref3.current = () => {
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
      setIsOpen13(true);
    }
  }, [requiresManagedProvider, cloudTokenPayload, user]);
  const callback20 = async () => {
    if (requiresManagedProvider && user && !(await loadUser())) {
      window.location.reload();
    }
  };
  const callback21 = useCallback(
    (value, value3, { replaceURL = true } = {}) => {
      if (replaceURL) {
        window.history.replaceState(value3, undefined, "#chat=" + value.id);
      }
      setChatID(value.id);
      setCurrentTab("chat");
      setLastOpenedChatID(value.id);
      setText(value.title);
      setDefaultEdittingIndex(-1);
      if (value3?.search) {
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
    callback15: hasSendFirstMessage,
    callback16,
    callback19: interval2,
    callback21,
    handleNewChatRequestedResult,
    isMissing2,
    isOpen13: isOpen,
    recordResult,
    value18: getChatData,
  };
}
