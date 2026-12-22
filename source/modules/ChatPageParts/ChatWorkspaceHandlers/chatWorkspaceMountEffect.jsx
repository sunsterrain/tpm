import {
  createSyncExecutor,
  isInIframe,
  parseChatHash,
} from "../../ChatUtilities.jsx";
import { getLocalStorage } from "../../Storage.jsx";
import {
  INSTALL_SKILL_PARAM,
  parseGithubSkillUrl,
  PENDING_INSTALL_SKILL_URL_KEY,
  setPendingInstallSkillUrl,
  initializePaddle,
} from "../../ChatPage.jsx";
import { captureAttributionFromUrl } from "../../Localization.jsx";
import { trackVercelEvent } from "../../Account.jsx";
import SharedEnvironment from "../../state/SharedEnvironment.jsx";
import { captureException } from "@sentry/browser";
import JsCookieJsCookie from "js-cookie";
import { purgeExpiredClientCache } from "../../state/ClientCache.jsx";
import { OPENAI_COMPLETION_ENDPOINTS } from "../../state/ApplicationConstants.jsx";
import {
  isOwnAppUrl,
  getBillingEnvironment,
} from "../../state/RuntimeEnvironment.jsx";
import { decodeJwtOrNull } from "../../Toolbox.jsx";
export function chatWorkspaceMountEffect({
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
}) {
  let { exec, returnValues } = createSyncExecutor(),
    options =
      isMissing && !value9
        ? {
            debounceMs: 200,
          }
        : undefined,
    callback2 = async () => {
      if (!hostConfig.hosted && !hostConfig.firstParty)
        try {
          let response = await fetch("/config.json"),
            data3 = await response.json();
          setHostConfig({
            hosted: data3.hosted,
            brand: data3.brand,
            tagline: data3.tagline,
            logoURL: data3.logoURL,
          });
        } catch (error) {
          console.error(error);
        }
    };
  async function callback13() {
    if (!autoArchiveOldChats && !autoDeleteArchivedChats) return;
    let items = await chatStoreRef.current.getAllChats({
      withArchived: true,
    });
    autoArchiveOldChats &&
      callback10(
        items
          .filter(
            (item) =>
              !!item.createdAt &&
              !item.archivedAt &&
              !item.favoritedAt &&
              !item.folderID &&
              !item.tags?.length &&
              new Date().getTime() - new Date(item.updatedAt).getTime() >
                36e5 * Number(autoArchiveOldChats),
          )
          .map((item) => item.id),
      );
    autoDeleteArchivedChats &&
      callback9(
        items
          .filter(
            (item) =>
              !!item.archivedAt &&
              new Date().getTime() - new Date(item.archivedAt).getTime() >
                36e5 * Number(autoDeleteArchivedChats),
          )
          .map((item) => item.id),
      );
  }
  exec(
    () =>
      void (
        serverHostConfig?.defaultDarkTheme &&
        !getLocalStorage().getItem("TM_useThemeMode") &&
        setThemeMode("dark")
      ),
  );
  exec(
    () =>
      void ((query?.import_character || query?.character) && setIsOpen8(true)),
  );
  exec(() => void (query?.import_plugin && setFlag13(true)));
  exec(() => {
    let initialGithubUrl2, isMissing3;
    initialGithubUrl2 = (() => {
      let uRL = new URL(window.location.href);
      if (!uRL.searchParams.has(INSTALL_SKILL_PARAM)) {
        let value = (() => {
          try {
            return parseGithubSkillUrl(
              window.sessionStorage.getItem(PENDING_INSTALL_SKILL_URL_KEY),
            );
          } catch {
            return null;
          }
        })();
        setPendingInstallSkillUrl(null);
        return value;
      }
      let githubSkillUrl = parseGithubSkillUrl(
        uRL.searchParams.get(INSTALL_SKILL_PARAM),
      );
      uRL.searchParams.delete(INSTALL_SKILL_PARAM);
      window.history.replaceState(window.history.state, document.title, uRL);
      setPendingInstallSkillUrl(null);
      return githubSkillUrl;
    })();
    isMissing3 = !serverHostConfig?.managed && !serverHostConfig?.hosted;
    return void (
      initialGithubUrl2 &&
      isMissing3 &&
      setInitialGithubUrl(initialGithubUrl2)
    );
  });
  exec(
    () =>
      void (new URLSearchParams(window.location.search).get("safe_mode")
        ? console.log("Safe mode enabled. Skip loading extensions.")
        : extensionURLs?.length &&
          extensionURLs.forEach((extensionURL) => {
            let element = document.createElement("script");
            element.src = extensionURL;
            element.async = true;
            element.setAttribute("type", "text/javascript");
            console.debug("Loading extension", extensionURL);
            document.body.appendChild(element);
          })),
  );
  exec(
    () =>
      void (
        serverHostConfig?.plugins?.some((item) => item.turnedOnByDefault) &&
        (setActivatePlugins2(true),
        setEnabledPluginsMap5((previousEnabledPluginsMap5 = {}) => ({
          ...previousEnabledPluginsMap5,
          ...Object.fromEntries(
            serverHostConfig.plugins
              .filter((plugin2) => {
                let matches =
                  previousEnabledPluginsMap5[plugin2.id] === undefined;
                return plugin2.turnedOnByDefault && matches;
              })
              .map((item) => [
                item.id,
                {
                  enabled: true,
                },
              ]),
          ),
        })))
      ),
  );
  exec(() =>
    (function () {
      if (isInIframe())
        if (typeof window.document.hasStorageAccess == "function")
          window.document.hasStorageAccess().then(
            function (result) {
              setFlag19(!result);
            },
            function (value) {
              setFlag19(true);
            },
          );
        else
          try {
            document.cookie = "testcookie=1";
            let value = document.cookie.includes("testcookie=1");
            document.cookie =
              "testcookie=1; expires=Thu, 01 Jan 1970 00:00:00 GMT";
            setFlag19(!value);
          } catch (error) {
            setFlag19(true);
          }
    })(),
  );
  exec(() => {
    let captureAttributionFromUrlResult = captureAttributionFromUrl();
    captureAttributionFromUrlResult &&
      trackVercelEvent("marketing-arrival", captureAttributionFromUrlResult);
  });
  exec(
    () =>
      void (
        window.location.protocol === "http:" &&
        window.location.hostname !== "localhost" &&
        window.location.hostname !==
          SharedEnvironment.sharedEnv.NEXT_PUBLIC_LOCAL_HOSTNAME &&
        setFlag20(true)
      ),
  );
  exec(() => void (callback15() && setShowFirstMsgTooltip(true)));
  exec(
    () =>
      void (
        serverHostConfig?.managed &&
        serverHostConfig?.licenseToken &&
        setTimeout(() => {
          callback17(serverHostConfig?.licenseToken);
        }, 100)
      ),
  );
  exec(() => {
    let value;
    value = (event) => {
      event.key === "TM_crossTabLastSynced" && callback5();
    };
    window.addEventListener("storage", value);
    return () => {
      window.removeEventListener("storage", value);
    };
  });
  exec(
    () =>
      void (
        window.location.hash === "#pricing" &&
        (setFlag2(true), (window.location.hash = ""))
      ),
  );
  exec(
    () =>
      void (callback5()
        .then(() => callback13())
        .then(() => {
          setFlag(true);
        })
        .catch((error) => {
          captureException(error, {
            extra: {
              source: "load-main-app-error",
            },
          });
          console.error("load main app error", error);
          setFlag(true);
        }),
      callback2(),
      setTimeout(() => {
        setFlag(true);
      }, 2e3)),
  );
  exec(
    () =>
      void (!("serviceWorker" in navigator)
        ? console.log("Service worker not supported")
        : window.navigator.serviceWorker
            .register("/sw.js", {
              scope: ".",
            })
            .then(
              function (result) {
                console.log(
                  "Service Worker registration successful with scope: ",
                  result.scope,
                );
              },
              function (value) {
                console.log("Service Worker registration failed: ", value);
              },
            )),
  );
  exec(
    () =>
      void (serverHostConfig?.managed !== true ||
      serverHostConfig?.requireLicenseKey
        ? callback19(licenseKey4)
        : callback18()),
  );
  exec(() => scheduleSync(options));
  exec(() =>
    (function () {
      let value = JsCookieJsCookie.get("typingmindcloud_token");
      if (value) {
        let orgID;
        try {
          orgID = decodeJwtOrNull(value).orgID;
        } catch (error) {
          console.error(error);
        }
        if (orgID) return;
        window.__STOP_LANDING_PAGE = true;
        scheduleSync(options);
      }
    })(),
  );
  exec(() => {
    let value;
    value = () => {
      if (document.visibilityState === "visible") {
        setShowNotification(false);
        scheduleSync();
        callback20();
      }
    };
    window.document.addEventListener("visibilitychange", value);
    return () => {
      window.document.removeEventListener("visibilitychange", value);
    };
  });
  exec(
    () =>
      void (
        !window.location.hash.startsWith("#chat=") &&
        reopenPreviousChat &&
        lastOpenedChatID &&
        (setChatID(lastOpenedChatID),
        (window.location.hash = "#chat=" + lastOpenedChatID))
      ),
  );
  exec(() => {
    let value;
    value = async () => {
      setIsOpen10(true);
    };
    window.addEventListener("open-unsynced-chats", value);
    return () => {
      window.removeEventListener("open-unsynced-chats", value);
    };
  });
  exec(() => void chatStoreRef.current.cleanupZombieBlobs());
  exec(() => {
    purgeExpiredClientCache();
  });
  exec(() => {
    let value;
    value = async () => {
      let chatHash = parseChatHash(window.location.href);
      if (chatHash?.chatId) {
        let value3 = await chatStoreRef.current.getChatData(chatHash.chatId);
        value3 &&
          callback21(value3, undefined, {
            replaceURL: false,
          });
      }
    };
    window.addEventListener("hashchange", value, false);
    return () => {
      window.removeEventListener("hashchange", value, false);
    };
  });
  exec(
    () =>
      void (
        resetOpenAIProxyAt &&
        Date.now() > resetOpenAIProxyAt &&
        (setCurrentCompletionEndpoint(OPENAI_COMPLETION_ENDPOINTS[0]),
        setResetOpenAIProxyAt(0))
      ),
  );
  exec(
    () =>
      void (
        isOwnAppUrl(window.location.origin) &&
        initializePaddle({
          environment: getBillingEnvironment(),
          token: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
        })
      ),
  );
  return () => {
    returnValues.forEach((returnValue) => returnValue());
  };
}
