import { createSyncExecutor } from "../../../shared/utils/asyncTasks.js";
import { parseChatHash } from "../../chat/history/chatList.js";
import { getLocalStorage } from "../../../services/storage/Storage.js";
import { initializePaddle } from "@paddle/paddle-js";
import { captureAttributionFromUrl } from "../../../i18n/Localization.js";
import { trackVercelEvent } from "../../account/accountHelpers.js";
import SharedEnvironment from "../../../services/api/SharedEnvironment.js";
import { captureException } from "@sentry/browser";
import Cookies from "js-cookie";
import { purgeExpiredClientCache } from "../../../services/api/ClientCache.js";
import { OPENAI_COMPLETION_ENDPOINTS } from "../../providers/openai/completionEndpoints.js";
import {
  isOwnAppUrl,
  getBillingEnvironment,
} from "../../../services/browser/RuntimeEnvironment.js";
import { takeSkillUrlToInstall } from "./takeSkillUrlToInstall.js";
import {
  loadExtensions,
  detectBlockedThirdPartyCookies,
  registerServiceWorker,
  isInsecurePage,
} from "./browserStartupTasks.js";
import { turnOnDefaultPlugins } from "./turnOnDefaultPlugins.js";
import { cleanUpOldChats } from "./cleanUpOldChats.js";
import { loadHostConfig } from "./loadHostConfig.js";
import { decodeJwtOrNull } from "../../plugins/toolboxHelpers.js";

/** Add an event listener and return a function that removes it. */
function listenTo(target, eventName, listener) {
  target.addEventListener(eventName, listener);
  return () => target.removeEventListener(eventName, listener);
}

/**
 * Everything the workspace does once when it opens, in this order. A step that fails is reported
 * and doesn't stop the others. Returns a function that removes the event listeners.
 */
export function startWorkspace({
  autoArchiveOldChats,
  autoDeleteArchivedChats,
  archiveChats,
  isFirstMessageLink,
  applyLicenseToken,
  refreshLicenseStatus,
  verifyLicense,
  reloadIfSignedOut,
  openChat,
  refreshChats,
  deleteChatsByIDs,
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
  const firstSyncOptions =
    isManagedSignedInUser && !hasSyncedBefore
      ? {
          debounceMs: 200,
        }
      : undefined;
  exec(() => {
    if (serverHostConfig?.defaultDarkTheme && !getLocalStorage().getItem("TM_useThemeMode")) {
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
    const initialGithubUrl = takeSkillUrlToInstall();
    const isUnmanagedHost = !serverHostConfig?.managed && !serverHostConfig?.hosted;
    if (initialGithubUrl && isUnmanagedHost) {
      setInitialGithubUrl(initialGithubUrl);
    }
  });
  exec(() => {
    loadExtensions(extensionURLs);
  });
  exec(() => {
    turnOnDefaultPlugins({ serverHostConfig, setActivatePlugins, setEnabledPluginsMap });
  });
  exec(() => {
    detectBlockedThirdPartyCookies(setAreThirdPartyCookiesBlocked);
  });
  exec(() => {
    const capturedAttribution = captureAttributionFromUrl();
    if (capturedAttribution) {
      trackVercelEvent("marketing-arrival", capturedAttribution);
    }
  });
  exec(() => {
    if (isInsecurePage()) {
      setIsInsecureOrigin(true);
    }
  });
  exec(() => {
    if (isFirstMessageLink()) {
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
  exec(() =>
    listenTo(window, "storage", (event) => {
      if (event.key === "TM_crossTabLastSynced") {
        refreshChats();
      }
    }),
  );
  exec(() => {
    if (window.location.hash === "#pricing") {
      setOpenBuy(true);
      window.location.hash = "";
    }
  });
  exec(() => {
    refreshChats()
      .then(() =>
        cleanUpOldChats({
          autoArchiveOldChats,
          autoDeleteArchivedChats,
          chatStoreRef,
          archiveChats,
          deleteChats: deleteChatsByIDs,
        }),
      )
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
    loadHostConfig({ hostConfig, setHostConfig });
    setTimeout(() => {
      setIsWorkspaceReady(true);
    }, 2000);
  });
  exec(() => {
    registerServiceWorker();
  });
  exec(() => {
    if (serverHostConfig?.managed !== true || serverHostConfig?.requireLicenseKey) {
      verifyLicense(licenseKey);
    } else {
      refreshLicenseStatus();
    }
  });
  exec(() => scheduleSync(firstSyncOptions));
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
      scheduleSync(firstSyncOptions);
    }
  });
  exec(() =>
    listenTo(window.document, "visibilitychange", () => {
      if (document.visibilityState === "visible") {
        setShowNotification(false);
        scheduleSync();
        reloadIfSignedOut();
      }
    }),
  );
  exec(() => {
    if (!window.location.hash.startsWith("#chat=") && reopenPreviousChat && lastOpenedChatID) {
      setChatID(lastOpenedChatID);
      window.location.hash = "#chat=" + lastOpenedChatID;
    }
  });
  exec(() =>
    listenTo(window, "open-unsynced-chats", () => {
      setIsUnsyncedChatsDialogOpen(true);
    }),
  );
  exec(() => {
    chatStoreRef.current.cleanupZombieBlobs();
  });
  exec(() => {
    purgeExpiredClientCache();
  });
  exec(() =>
    listenTo(window, "hashchange", async () => {
      const chatHash = parseChatHash(window.location.href);
      if (chatHash?.chatId) {
        const chatData = await chatStoreRef.current.getChatData(chatHash.chatId);
        if (chatData) {
          openChat(chatData, undefined, {
            replaceURL: false,
          });
        }
      }
    }),
  );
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
