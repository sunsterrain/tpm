import { createSyncExecutor } from "../../../shared/utils/asyncTasks.js";
import { isInIframe } from "../../../shared/utils/browser.js";
import { parseChatHash } from "../../chat/history/chatList.js";
import { getLocalStorage } from "../../../services/storage/Storage.js";
import { INSTALL_SKILL_PARAM } from "../../agents/INSTALL_SKILL_PARAM.js";
import { parseGithubSkillUrl } from "../../agents/parseGithubSkillUrl.js";
import {
  PENDING_INSTALL_SKILL_URL_KEY,
  setPendingInstallSkillUrl,
} from "../../agents/setPendingInstallSkillUrl.js";
import { initializePaddle } from "../../chat/ChatPage.jsx";
import { captureAttributionFromUrl } from "../../../i18n/Localization.js";
import { trackVercelEvent } from "../../account/accountHelpers.js";
import SharedEnvironment from "../../../services/api/SharedEnvironment.js";
import { captureException } from "@sentry/browser";
import Cookies from "js-cookie";
import { purgeExpiredClientCache } from "../../../services/api/ClientCache.js";
import { OPENAI_COMPLETION_ENDPOINTS } from "../../../shared/constants/ApplicationConstants.js";
import {
  isOwnAppUrl,
  getBillingEnvironment,
} from "../../../services/browser/RuntimeEnvironment.js";
import { decodeJwtOrNull } from "../../plugins/toolboxHelpers.js";

export function chatWorkspaceMountEffect({
  autoArchiveOldChats,
  autoDeleteArchivedChats,
  archiveChats,
  hasSendFirstMessage,
  applyLicenseToken,
  refreshLicenseStatus,
  interval,
  reloadIfSignedOut,
  openChat,
  recordResultCallback: refreshChats,
  handleDeleteChatsByIDs: deleteStaleArchivedChats,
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
}) {
  const { exec, returnValues } = createSyncExecutor();
  const options =
    isManagedSignedInUser && !hasSyncedBefore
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
    const allChats = await chatStoreRef.current.getAllChats({
      withArchived: true,
    });
    if (autoArchiveOldChats) {
      archiveChats(
        allChats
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
        allChats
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
  exec(() => {
    if (
      serverHostConfig?.defaultDarkTheme &&
      !getLocalStorage().getItem("TM_useThemeMode")
    ) {
      setThemeMode("dark");
    }
  });
  exec(() => {
    if (query?.import_character || query?.character) {
      setIsImportAgentsDialogOpen(true);
    }
  });
  exec(() => {
    if (query?.import_plugin) {
      setIsPluginImportDialogOpen(true);
    }
  });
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
  exec(() => {
    if (new URLSearchParams(window.location.search).get("safe_mode")) {
      console.log("Safe mode enabled. Skip loading extensions.");
    } else {
      if (extensionURLs?.length) {
        extensionURLs.forEach((extensionURL) => {
          const scriptElement = document.createElement("script");
          scriptElement.src = extensionURL;
          scriptElement.async = true;
          scriptElement.setAttribute("type", "text/javascript");
          console.debug("Loading extension", extensionURL);
          document.body.appendChild(scriptElement);
        });
      }
    }
  });
  exec(() => {
    if (serverHostConfig?.plugins?.some((plugin) => plugin.turnedOnByDefault)) {
      setActivatePlugins(true);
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
      }));
    }
  });
  exec(() => {
    if (isInIframe()) {
      if (typeof window.document.hasStorageAccess == "function")
        window.document.hasStorageAccess().then(
          function (result) {
            setAreThirdPartyCookiesBlocked(!result);
          },
          function (error) {
            setAreThirdPartyCookiesBlocked(true);
          },
        );
      else {
        try {
          document.cookie = "testcookie=1";
          const areCookiesEnabled = document.cookie.includes("testcookie=1");
          document.cookie =
            "testcookie=1; expires=Thu, 01 Jan 1970 00:00:00 GMT";
          setAreThirdPartyCookiesBlocked(!areCookiesEnabled);
        } catch (error) {
          setAreThirdPartyCookiesBlocked(true);
        }
      }
    }
  });
  exec(() => {
    const captureAttributionFromUrlResult = captureAttributionFromUrl();
    if (captureAttributionFromUrlResult) {
      trackVercelEvent("marketing-arrival", captureAttributionFromUrlResult);
    }
  });
  exec(() => {
    if (
      window.location.protocol === "http:" &&
      window.location.hostname !== "localhost" &&
      window.location.hostname !==
        SharedEnvironment.sharedEnv.NEXT_PUBLIC_LOCAL_HOSTNAME
    ) {
      setIsInsecureOrigin(true);
    }
  });
  exec(() => {
    if (hasSendFirstMessage()) {
      setShowFirstMsgTooltip(true);
    }
  });
  exec(() => {
    if (serverHostConfig?.managed && serverHostConfig?.licenseToken) {
      setTimeout(() => {
        applyLicenseToken(serverHostConfig?.licenseToken);
      }, 100);
    }
  });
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
  exec(() => {
    if (window.location.hash === "#pricing") {
      setOpenBuy(true);
      window.location.hash = "";
    }
  });
  exec(() => {
    refreshChats()
      .then(() => cleanUpOldChats())
      .then(() => {
        setIsWorkspaceReady(true);
      })
      .catch((error) => {
        captureException(error, {
          extra: {
            source: "load-main-app-error",
          },
        });
        console.error("load main app error", error);
        setIsWorkspaceReady(true);
      });
    loadHostConfig();
    setTimeout(() => {
      setIsWorkspaceReady(true);
    }, 2e3);
  });
  exec(() => {
    if (!("serviceWorker" in navigator)) {
      console.log("Service worker not supported");
    } else {
      window.navigator.serviceWorker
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
        );
    }
  });
  exec(() => {
    if (
      serverHostConfig?.managed !== true ||
      serverHostConfig?.requireLicenseKey
    ) {
      interval(licenseKey);
    } else {
      refreshLicenseStatus();
    }
  });
  exec(() => scheduleSync(options));
  exec(() => {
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
  });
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
  exec(() => {
    if (
      !window.location.hash.startsWith("#chat=") &&
      reopenPreviousChat &&
      lastOpenedChatID
    ) {
      setChatID(lastOpenedChatID);
      window.location.hash = "#chat=" + lastOpenedChatID;
    }
  });
  exec(() => {
    const updateIsOpen = async () => {
      setIsUnsyncedChatsDialogOpen(true);
    };
    window.addEventListener("open-unsynced-chats", updateIsOpen);
    return () => {
      window.removeEventListener("open-unsynced-chats", updateIsOpen);
    };
  });
  exec(() => {
    chatStoreRef.current.cleanupZombieBlobs();
  });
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
  exec(() => {
    if (resetOpenAIProxyAt && Date.now() > resetOpenAIProxyAt) {
      setCurrentCompletionEndpoint(OPENAI_COMPLETION_ENDPOINTS[0]);
      setResetOpenAIProxyAt(0);
    }
  });
  exec(() => {
    if (isOwnAppUrl(window.location.origin)) {
      initializePaddle({
        environment: getBillingEnvironment(),
        token: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
      });
    }
  });
  return () => {
    returnValues.forEach((returnValue) => returnValue());
  };
}
