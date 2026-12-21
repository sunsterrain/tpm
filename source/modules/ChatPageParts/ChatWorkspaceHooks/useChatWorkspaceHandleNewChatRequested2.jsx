import {
  p$,
  useResetOpenAIProxyAt,
  useCurrentCompletionEndpoint,
  getOrAssignAbVariant,
  AB_LANDING_CTA_KEY,
  LocalizationApi,
} from "../../ChatPage.jsx";
import {
  DEFAULT_SIDEBAR_COLOR_HUE,
  verifyLicenseToken,
} from "../../ChatUtilities.jsx";
import * as React from "react";
import { useChatWorkspaceRecord } from "./useChatWorkspaceRecord.jsx";
import JsCookieJsCookie from "js-cookie";
import { useChatWorkspaceHandleNewChatRequested } from "./useChatWorkspaceHandleNewChatRequested.jsx";
import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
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
import { chatWorkspaceCallback4 } from "../ChatWorkspaceHandlers/chatWorkspaceCallback4.jsx";
import { setUser } from "@sentry/browser";
import { useChatWorkspacePart } from "./useChatWorkspacePart.jsx";
export function useChatWorkspaceHandleNewChatRequested2({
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
}) {
  let [value11] = p$(DEFAULT_SIDEBAR_COLOR_HUE);
  let [resetOpenAIProxyAt, setResetOpenAIProxyAt] = useResetOpenAIProxyAt(0);
  let [currentCompletionEndpoint, setCurrentCompletionEndpoint] =
    useCurrentCompletionEndpoint("https://api.openai.com/v1/chat/completions");
  let [isOpen13, setIsOpen13] = React.useState(false);
  let isMissing2 =
    !flag22 &&
    (hostConfig.hosted
      ? hostConfig.requireLicenseKey
      : false === licenseVerified);
  let sidebarColorHue = Number.isInteger(hostConfig?.sidebarColorHue)
    ? hostConfig?.sidebarColorHue
    : value11;
  const { callback3, callback4, callback5, record, ref3, value12 } =
    useChatWorkspaceRecord({
      callback,
      chatStoreRef,
      isDarkMode,
      scheduleSync,
      setChatUniqeTags2,
      setChats,
      setChatsLoaded,
      setUserMemories,
      sidebarColorHue,
      viewArchivedChats,
    });
  let callback6 = React.useCallback(() => {
    let value = JsCookieJsCookie.get("typingmindcloud_token");
    licenseVerified &&
      hasValidActiveProvider &&
      !remindBackupDone2 &&
      !value &&
      callback14();
  }, [licenseVerified, remindBackupDone2, hasValidActiveProvider]);
  const {
    callback10,
    callback11,
    callback7,
    callback8,
    callback9,
    handleNewChatRequested,
    value13,
    value14,
    value15,
    value16,
    value17,
  } = useChatWorkspaceHandleNewChatRequested({
    callback3,
    callback4,
    callback5,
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
    setSentFirstMessage2,
    setState3,
    setState4,
    setText,
    setViewArchivedChats,
  });
  MountEffectHook(() =>
    chatWorkspaceMountEffect({
      autoArchiveOldChats,
      autoDeleteArchivedChats,
      callback10,
      callback15,
      callback17,
      callback18,
      callback19,
      callback20,
      callback21,
      callback5,
      callback9,
      chatStoreRef,
      extensionURLs,
      hostConfig,
      isMissing,
      lastOpenedChatID,
      licenseKey4,
      query,
      reopenPreviousChat,
      resetOpenAIProxyAt,
      scheduleSync,
      serverHostConfig,
      setActivatePlugins2,
      setChatID,
      setCurrentCompletionEndpoint,
      setEnabledPluginsMap5,
      setFlag,
      setFlag13,
      setFlag19,
      setFlag2,
      setFlag20,
      setHostConfig,
      setInitialGithubUrl,
      setIsOpen10,
      setIsOpen8,
      setResetOpenAIProxyAt,
      setShowFirstMsgTooltip,
      setShowNotification,
      setThemeMode,
      value9,
    }),
  );
  React.useEffect(
    () =>
      chatWorkspaceEffect({
        callback15,
        callback5,
        ref,
        ref3,
        setFlag23,
        setFlag24,
        syncEventRef,
        syncInitiatedOnDevice,
      }),
    [callback5, syncEventRef, syncInitiatedOnDevice],
  );
  React.useEffect(() => {
    if (!hostConfig.loginRequired && query.agent && !state3) {
      let { agent, ...value } = query,
        characterByID = findCharacterByID(agent);
      if (characterByID) {
        setState3(characterByID);
        list.replace({
          pathname: list.pathname,
          query: {
            ...value,
          },
        });
      }
    }
  }, [query, state3, findCharacterByID, list, hostConfig.loginRequired]);
  React.useEffect(() => {
    Object.entries(record).forEach(([value, value3]) => {
      document.body.style.setProperty(value, value3);
    });
  }, [record]);
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentTab]);
  React.useEffect(() => {
    isDarkMode
      ? document.documentElement.classList.add("dark")
      : document.documentElement.classList.remove("dark");
  }, [isDarkMode]);
  React.useEffect(() => {
    null !== licenseVerified &&
      (licenseVerified || hostConfig?.managed
        ? unsubscribe()
        : registerHandler({
            id: "openModal",
            handler: () => {
              !window.document.getElementById("headlessui-portal-root") &&
                (licenseVerified || hostConfig?.managed
                  ? unsubscribe()
                  : isOwnAppUrl(window.location.origin) && setIsOpen9(true));
            },
          }));
  }, [licenseVerified, hostConfig, registerHandler, unsubscribe]);
  let callback14 = () => {
    [
      "https://setapp.typingcloud.com",
      "https://www.typingmind.com",
      "http://localhost:8151",
    ].includes(window.location.origin) && setIsOpen2(true);
  };
  React.useEffect(() => {
    if (hostConfig.managed || hostConfig.hosted) return void setFlag14(true);
    if (null !== licenseVerified) {
      if (true === licenseVerified) return void setFlag14(true);
      setTimeout(() => {
        let uRLSearchParams = new URLSearchParams(window.location.search);
        if (
          uRLSearchParams.get("thankyou") ||
          uRLSearchParams.get("paddle_transaction_id") ||
          "#thankyou" === window.location.hash ||
          window.__STOP_LANDING_PAGE
        )
          return void setFlag14(true);
        if ("#show-license" === window.location.hash) {
          setFlag14(true);
          setFlag3(true);
        } else {
          let callback2 = () => {
            let orAssignAbVariant = getOrAssignAbVariant(AB_LANDING_CTA_KEY);
            setFlag22(true);
            trackVercelEvent("show-landing-page", {
              [AB_LANDING_CTA_KEY]: orAssignAbVariant,
            });
          };
          if (!(isOwnAppUrl(window.location.origin) && !resolveStoredLocale()))
            return void callback2();
          let detectBrowserLocaleResult = detectBrowserLocale();
          syncSiteLocaleCookie(detectBrowserLocaleResult);
          if (detectBrowserLocaleResult === i18n.locale)
            return void callback2();
          (0, LocalizationApi.f)(detectBrowserLocaleResult)
            .then(() => {
              document.documentElement.setAttribute("lang", i18n.locale);
            })
            .finally(callback2);
        }
      }, 500);
    }
  }, [hostConfig, licenseVerified]);
  let value18 = React.useCallback(
    async (value) => await chatStoreRef.current.getChatData(value),
    [],
  );
  let callback15 = () =>
    !!new URLSearchParams(window.location.search).get("send-first-message");
  let callback16 = React.useCallback(() => {
    let { "send-first-message": value, ...value3 } = list.query;
    list.push(
      {
        pathname: list.pathname,
        query: value3,
      },
      void 0,
      {
        shallow: true,
      },
    );
  }, [list]);
  let callback17 = async (lastVerifiedToken2) => {
    setLastVerifiedToken(lastVerifiedToken2);
    setLicensePayload(await verifyLicenseToken(lastVerifiedToken2));
  };
  let callback18 = React.useCallback(async () => {
    if (
      serverHostConfig?.managed === true &&
      !serverHostConfig?.requireLicenseKey &&
      user &&
      "anonymous" === user.externalUserID
    )
      return void setLicenseVerified(true);
    if (!lastVerifiedToken && !serverHostConfig?.licenseToken) {
      setLicenseVerified(false);
      setLicensePayload(null);
      return;
    }
    try {
      let licensePayload2 = await verifyLicenseToken(
        serverHostConfig?.licenseToken || lastVerifiedToken,
      );
      setLicensePayload(licensePayload2);
      setLicenseVerified(true);
      if (
        serverHostConfig?.managed === true &&
        !serverHostConfig?.requireLicenseKey &&
        user &&
        !serverHostConfig.licenseToken
      ) {
        let exp = licensePayload2?.payload?.exp;
        if (exp) {
          let value = Math.floor((exp - Date.now() / 1e3) / 86400);
          console.warn(
            `License verification failed. Current expiration date: ${value} days. `,
          );
          value < 3 && setFlag15(true);
        }
      }
    } catch (error) {
      console.error("verifyLastSavedToken failed:", error);
      setLicenseVerified(false);
      setLicensePayload(null);
      serverHostConfig?.managed !== true ||
        serverHostConfig?.requireLicenseKey ||
        !user ||
        serverHostConfig.licenseToken ||
        setFlag15(true);
    }
  }, [
    lastVerifiedToken,
    setLicenseVerified,
    setLicensePayload,
    serverHostConfig,
    user,
    setFlag15,
  ]);
  let callback19 = React.useCallback(
    (licenseKey42) =>
      chatWorkspaceCallback4(
        {
          callback18,
          setFlag3,
          setLastVerifiedToken,
          setLicenseError,
          setLicenseKey4,
          setLicensePayload,
          setLicenseVerified,
        },
        licenseKey42,
      ),
    [
      setLicenseVerified,
      setLicenseError,
      setLicensePayload,
      setLicenseKey4,
      setLastVerifiedToken,
      callback18,
    ],
  );
  let ref4 = React.useRef(Date.now());
  React.useEffect(() => {
    if (
      (serverHostConfig?.managed === true &&
        !serverHostConfig?.requireLicenseKey) ||
      !licenseKey4
    )
      return;
    let interval = () => {
        ref4.current = Date.now();
        callback19(licenseKey4);
      },
      setIntervalResult = setInterval(interval, 36e5),
      handleVisibilitychange = () => {
        let amount = Date.now() - ref4.current;
        "visible" === document.visibilityState && amount >= 6e5 && interval();
      };
    document.addEventListener("visibilitychange", handleVisibilitychange);
    return () => {
      clearInterval(setIntervalResult);
      document.removeEventListener("visibilitychange", handleVisibilitychange);
    };
  }, [
    licenseKey4,
    callback19,
    serverHostConfig?.managed,
    serverHostConfig?.requireLicenseKey,
  ]);
  React.useEffect(() => {
    ref3.current = () => {
      !lastVerifiedToken && licenseKey4 && callback19(licenseKey4);
    };
  }, [lastVerifiedToken, licenseKey4, callback19]);
  React.useEffect(() => {
    let record2 = {};
    cloudTokenPayload?.user?.id && (record2.id = cloudTokenPayload.user.id);
    licensePayload?.payload?.licenseID &&
      (record2.licenseID = licensePayload.payload.licenseID);
    Object.keys(record2).length && setUser(record2);
  }, [licensePayload, cloudTokenPayload]);
  React.useEffect(() => {
    requiresManagedProvider &&
      cloudTokenPayload?.user &&
      !user &&
      setIsOpen13(true);
  }, [requiresManagedProvider, cloudTokenPayload, user]);
  let callback20 = async () => {
    requiresManagedProvider &&
      user &&
      ((await loadUser()) || window.location.reload());
  };
  let callback21 = React.useCallback(
    (value, value3, { replaceURL = true } = {}) => {
      replaceURL &&
        window.history.replaceState(value3, void 0, "#chat=" + value.id);
      setChatID(value.id);
      setCurrentTab("chat");
      setLastOpenedChatID(value.id);
      setText(value.title);
      setDefaultEdittingIndex(-1);
      value3?.search && setShouldScrollToMessage(Date.now());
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
    callback10,
    callback11,
    callback15,
    callback16,
    callback19,
    callback21,
    callback3,
    callback4,
    callback5,
    callback7,
    callback8,
    callback9,
    handleNewChatRequested,
    isMissing2,
    isOpen13,
    value12,
    value13,
    value14,
    value15,
    value16,
    value17,
    value18,
  };
}
