import type { Dispatch, SetStateAction } from "react";
import { createSyncExecutor } from "../../../shared/utils/asyncTasks.ts";
import { parseChatHash } from "../../chat/history/chatList.ts";
import { getLocalStorage } from "../../../services/storage/Storage.ts";
import { initializePaddle } from "@paddle/paddle-js";
import { captureAttributionFromUrl } from "../../../i18n/Localization.ts";
import { trackVercelEvent } from "../../account/accountHelpers.ts";
import SharedEnvironment from "../../../services/api/SharedEnvironment.ts";
import { captureException } from "@sentry/browser";
import Cookies from "js-cookie";
import { purgeExpiredClientCache } from "../../../services/api/ClientCache.ts";
import { OPENAI_COMPLETION_ENDPOINTS } from "../../providers/openai/completionEndpoints.ts";
import {
  isOwnAppUrl,
  getBillingEnvironment,
} from "../../../services/browser/RuntimeEnvironment.ts";
import { takeSkillUrlToInstall } from "./takeSkillUrlToInstall.ts";
import {
  loadExtensions,
  detectBlockedThirdPartyCookies,
  registerServiceWorker,
  isInsecurePage,
} from "./browserStartupTasks.ts";
import { turnOnDefaultPlugins } from "./turnOnDefaultPlugins.ts";
import { cleanUpOldChats } from "./cleanUpOldChats.ts";
import { loadHostConfig } from "./loadHostConfig.ts";
import { decodeJwtOrNull } from "../../plugins/toolboxHelpers.ts";
import type { HostConfig } from "../../../shared/types";

/** Add an event listener and return a function that removes it. */
function listenTo(target: any, eventName: string, listener: (event: any) => void) {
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
}: {
  autoArchiveOldChats: string | number;
  autoDeleteArchivedChats: string | number;
  archiveChats: (chatIDs: string[]) => void;
  isFirstMessageLink: () => boolean;
  applyLicenseToken: (lastVerifiedToken: string | Uint8Array<ArrayBufferLike>) => void;
  refreshLicenseStatus: () => Promise<void>;
  verifyLicense: (licenseKey: string) => void;
  reloadIfSignedOut: () => void;
  openChat: (...args: any[]) => any;
  refreshChats: () => any;
  deleteChatsByIDs: (items: string[]) => void;
  chatStoreRef: { current: any };
  extensionURLs: string[];
  hostConfig: HostConfig;
  isManagedSignedInUser: boolean;
  lastOpenedChatID: string | null | undefined;
  licenseKey: string;
  query: any;
  reopenPreviousChat: boolean;
  resetOpenAIProxyAt: number;
  scheduleSync: (...args: any[]) => any;
  serverHostConfig: HostConfig;
  setActivatePlugins: (nextStateOrUpdater: boolean | ((previousState: boolean) => boolean)) => void;
  setChatID: (value: string) => void;
  setCurrentCompletionEndpoint: (value: string) => void;
  setEnabledPluginsMap: (value: string) => void;
  setIsWorkspaceReady: (value: boolean) => void;
  setIsPluginImportDialogOpen: (value: boolean) => void;
  setAreThirdPartyCookiesBlocked: Dispatch<SetStateAction<boolean>>;
  setOpenBuy: (value: boolean) => void;
  setIsInsecureOrigin: (value: boolean) => void;
  setHostConfig: (value: string) => void;
  setInitialGithubUrl: (value: string) => void;
  setIsUnsyncedChatsDialogOpen: (value: boolean) => void;
  setIsImportAgentsDialogOpen: (value: boolean) => void;
  setResetOpenAIProxyAt: (value: number) => void;
  setShowFirstMsgTooltip: (value: boolean) => void;
  setShowNotification: (value: boolean) => void;
  setThemeMode: (value: string) => void;
  hasSyncedBefore: boolean;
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
        applyLicenseToken(serverHostConfig?.licenseToken!);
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
      .catch((error: any) => {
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
        orgID = decodeJwtOrNull(cloudToken)!.orgID;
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
        token: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN!,
      });
    }
  });
  return () => {
    returnValues.forEach((returnValue) => returnValue());
  };
}
