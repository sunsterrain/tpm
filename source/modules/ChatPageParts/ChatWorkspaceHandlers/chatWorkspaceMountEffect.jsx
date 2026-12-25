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
import Cookies from "js-cookie";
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
  callback10: archiveChats,
  hasSendFirstMessage,
  callback17: applyLicenseToken,
  callback18: refreshLicenseStatus,
  interval,
  callback20: reloadIfSignedOut,
  callback21: openChat,
  recordResultCallback: refreshChats,
  callback9: deleteStaleArchivedChats,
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
  value9: hasSyncedBefore,
}) {
  const { exec, returnValues } = createSyncExecutor();
  const options =
    isMissing && !hasSyncedBefore
      ? {
          debounceMs: 200,
        }
      : undefined;
  const loadHostConfig = async () => {
    if (!hostConfig.hosted && !hostConfig.firstParty) {
      try {
        const response = await fetch("/config.json");
        const hostConfig = await response.json();
        setHostConfig({
          hosted: hostConfig.hosted,
          brand: hostConfig.brand,
          tagline: hostConfig.tagline,
          logoURL: hostConfig.logoURL,
        });
      } catch (error) {
        console.error(error);
      }
    }
  };
  async function cleanUpOldChats() {
    if (!autoArchiveOldChats && !autoDeleteArchivedChats) return;
    const items = await chatStoreRef.current.getAllChats({
      withArchived: true,
    });
    if (autoArchiveOldChats) {
      archiveChats(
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
    }
    if (autoDeleteArchivedChats) {
      deleteStaleArchivedChats(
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
    const initialGithubUrl = (() => {
      const uRL = new URL(window.location.href);
      if (!uRL.searchParams.has(INSTALL_SKILL_PARAM)) {
        const pendingSkillURL = (() => {
          try {
            return parseGithubSkillUrl(
              window.sessionStorage.getItem(PENDING_INSTALL_SKILL_URL_KEY),
            );
          } catch {
            return null;
          }
        })();
        setPendingInstallSkillUrl(null);
        return pendingSkillURL;
      }
      const githubSkillUrl = parseGithubSkillUrl(
        uRL.searchParams.get(INSTALL_SKILL_PARAM),
      );
      uRL.searchParams.delete(INSTALL_SKILL_PARAM);
      window.history.replaceState(window.history.state, document.title, uRL);
      setPendingInstallSkillUrl(null);
      return githubSkillUrl;
    })();
    const isMissing = !serverHostConfig?.managed && !serverHostConfig?.hosted;
    if (initialGithubUrl && isMissing) {
      setInitialGithubUrl(initialGithubUrl);
    }
  });
  exec(
    () =>
      void (new URLSearchParams(window.location.search).get("safe_mode")
        ? console.log("Safe mode enabled. Skip loading extensions.")
        : extensionURLs?.length &&
          extensionURLs.forEach((extensionURL) => {
            const element = document.createElement("script");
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
        serverHostConfig?.plugins?.some((plugin) => plugin.turnedOnByDefault) &&
        (setActivatePlugins(true),
        setEnabledPluginsMap((previousEnabledPluginsMap = {}) => ({
          ...previousEnabledPluginsMap,
          ...Object.fromEntries(
            serverHostConfig.plugins
              .filter((plugin) => {
                const matches =
                  previousEnabledPluginsMap[plugin.id] === undefined;
                return plugin.turnedOnByDefault && matches;
              })
              .map((plugin) => [
                plugin.id,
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
      if (isInIframe()) {
        if (typeof window.document.hasStorageAccess == "function")
          window.document.hasStorageAccess().then(
            function (result) {
              setFlag19(!result);
            },
            function (error) {
              setFlag19(true);
            },
          );
        else {
          try {
            document.cookie = "testcookie=1";
            const areCookiesEnabled = document.cookie.includes("testcookie=1");
            document.cookie =
              "testcookie=1; expires=Thu, 01 Jan 1970 00:00:00 GMT";
            setFlag19(!areCookiesEnabled);
          } catch (error) {
            setFlag19(true);
          }
        }
      }
    })(),
  );
  exec(() => {
    const captureAttributionFromUrlResult = captureAttributionFromUrl();
    if (captureAttributionFromUrlResult) {
      trackVercelEvent("marketing-arrival", captureAttributionFromUrlResult);
    }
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
  exec(() => void (hasSendFirstMessage() && setShowFirstMsgTooltip(true)));
  exec(
    () =>
      void (
        serverHostConfig?.managed &&
        serverHostConfig?.licenseToken &&
        setTimeout(() => {
          applyLicenseToken(serverHostConfig?.licenseToken);
        }, 100)
      ),
  );
  exec(() => {
    const handleEvent = (event) => {
      if (event.key === "TM_crossTabLastSynced") {
        refreshChats();
      }
    };
    window.addEventListener("storage", handleEvent);
    return () => {
      window.removeEventListener("storage", handleEvent);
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
      void (refreshChats()
        .then(() => cleanUpOldChats())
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
      loadHostConfig(),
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
              function (error) {
                console.log("Service Worker registration failed: ", error);
              },
            )),
  );
  exec(
    () =>
      void (serverHostConfig?.managed !== true ||
      serverHostConfig?.requireLicenseKey
        ? interval(licenseKey)
        : refreshLicenseStatus()),
  );
  exec(() => scheduleSync(options));
  exec(() =>
    (function () {
      const cloudToken = Cookies.get("typingmindcloud_token");
      if (cloudToken) {
        let orgID;
        try {
          orgID = decodeJwtOrNull(cloudToken).orgID;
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
    const handleEvent = () => {
      if (document.visibilityState === "visible") {
        setShowNotification(false);
        scheduleSync();
        reloadIfSignedOut();
      }
    };
    window.document.addEventListener("visibilitychange", handleEvent);
    return () => {
      window.document.removeEventListener("visibilitychange", handleEvent);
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
    const updateIsOpen = async () => {
      setIsOpen(true);
    };
    window.addEventListener("open-unsynced-chats", updateIsOpen);
    return () => {
      window.removeEventListener("open-unsynced-chats", updateIsOpen);
    };
  });
  exec(() => void chatStoreRef.current.cleanupZombieBlobs());
  exec(() => {
    purgeExpiredClientCache();
  });
  exec(() => {
    const handleEvent = async () => {
      const chatHash = parseChatHash(window.location.href);
      if (chatHash?.chatId) {
        const chatData = await chatStoreRef.current.getChatData(
          chatHash.chatId,
        );
        if (chatData) {
          openChat(chatData, undefined, {
            replaceURL: false,
          });
        }
      }
    };
    window.addEventListener("hashchange", handleEvent, false);
    return () => {
      window.removeEventListener("hashchange", handleEvent, false);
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
