import * as PaddlePaddleJsImport from "@paddle/paddle-js";
import { memo } from "react";
import { migrateDefaultModel } from "../../services/storage/migrations/migrateDefaultModel.js";
import { migrateUserCharacters } from "../../services/storage/migrations/migrateUserCharacters.js";
import { migrateChatList } from "../../services/storage/migrations/migrateChatList.js";
import { migrateFolderList } from "../../services/storage/migrations/migrateFolderList.js";
import { migrateAnthropicEndpoint } from "../../services/storage/migrations/migrateAnthropicEndpoint.js";
import { normalizeUserProfiles } from "../../services/storage/migrations/normalizeUserProfiles.js";
import { migrateUserProfileHistory } from "../../services/storage/migrations/migrateUserProfileHistory.js";
import { migrateSearchKeyToPlugin } from "../../services/storage/migrations/migrateSearchKeyToPlugin.js";
import { removeLegacyTokenUsage } from "./generation/tokenUsage.js";
import { migrateFolderChatIds } from "../../services/storage/migrations/migrateFolderChatIds.js";
import { restoreBuiltInAgentTypes } from "../../services/storage/migrations/restoreBuiltInAgentTypes.js";
import { migrateCustomModels } from "../../services/storage/migrations/migrateCustomModels.js";
import { migrateBlobStorage } from "../../services/storage/migrations/migrateBlobStorage.js";
import { migrateChatAgentReferences } from "../../services/storage/migrations/migrateChatAgentReferences.js";
import { migrateDefaultModelParameters } from "../../services/storage/migrations/migrateDefaultModelParameters.js";
import { migrateProviderSettings } from "../../services/storage/migrations/migrateProviderSettings.js";
import { migrateInstalledModelIds } from "../../services/storage/migrations/migrateInstalledModelIds.js";
import { migrateMessageAnnotations } from "../../services/storage/migrations/migrateMessageAnnotations.js";
import { removeUnusedOpenRouterImages } from "../../services/storage/migrations/removeUnusedOpenRouterImages.js";
import { messageActions } from "./chatActions.jsx";
import {
  migrateUserPromptsToIndexedDB,
  migrateUserCharactersToIndexedDB,
  migrateInstalledPluginsToIndexedDB,
  migrateDarkThemeToThemeMode,
} from "../../services/storage/legacyStorage.js";
import SharedEnvironment from "../../services/api/SharedEnvironment.js";
import "react-tooltip";
import Cookies from "js-cookie";
import SupportedLocaleCatalog from "../../i18n/SupportedLocaleCatalog.js";
import dynamic from "next/dynamic";
import { SYNC_PHASE } from "../../services/sync/SyncResponseParser.js";
import "styled-jsx/style";
import { createPricingSections } from "../marketing/createPricingSections.jsx";
import { postPasskeyLogin } from "../authentication/postPasskeyLogin.js";
import { createMessageHistory } from "./conversation/createMessageHistory.jsx";
import { WorkspaceTabSkeleton } from "../workspace/WorkspaceTabSkeleton.jsx";
import { localeFlags } from "../../i18n/localeFlags.jsx";
import { createChatController } from "./generation/createChatController.js";
import { CHAT_TOOLBAR_ACTIONS } from "./composer/CHAT_TOOLBAR_ACTIONS.js";
import { CommentAlertIcon } from "../../shared/icons/CommentAlertIcon.jsx";
import { DynamicImportReloadButton } from "../workspace/DynamicImportReloadButton.jsx";
import { CHANGELOG_URL } from "../workspace/changelogFeed.js";
import { COOKIE_SAMESITE_MIGRATED_KEY } from "../authentication/authenticationConstants.js";
import { AUTH_COOKIES } from "../authentication/AUTH_COOKIES.js";

export const initializePaddle = PaddlePaddleJsImport.initializePaddle;
export const pricingSections = createPricingSections();
let promise2 = Promise.resolve();
export function requestLoginOptions() {
  const list = promise2.then(() =>
    postPasskeyLogin({
      path: "/options",
      body: {},
    }),
  );
  promise2 = list.catch(() => null);
  return list;
}

export const conversationStartActions = messageActions
  .filter((messageAction) => CHAT_TOOLBAR_ACTIONS.includes(messageAction.id))
  .concat({
    id: "chat-info",
    label: "About this chat",
    icon: CommentAlertIcon,
    dataElementID: "chat-info-button",
  });

export class ChatUploadError extends Error {}

const MessageHistory = createMessageHistory();
export const MemoizedMessageHistory = memo(MessageHistory);
export const compactMessageActions = messageActions.filter((messageAction) =>
  ["regenerate", "new-chat", "list-more"].includes(messageAction.id),
);

export const LazyCanvas = dynamic(
  () => import("../canvas/Canvas.jsx").then((module) => module.CanvasApi),
  {
    loading: DynamicImportReloadButton,
  },
);

export const LazyDocumentPreview = dynamic(
  () =>
    import("../attachments/DocumentPreview.jsx").then(
      (module) => module.DocumentPreviewApi,
    ),
  {
    loading: DynamicImportReloadButton,
  },
);

export const LazyArtifactsPanel = dynamic(
  () =>
    import("../artifacts/ArtifactsPanel.jsx").then(
      (module) => module.ArtifactsPanelApi,
    ),
  {
    loading: DynamicImportReloadButton,
  },
);

export const LazyChatFilesPanel = dynamic(
  () =>
    import("./conversation/ChatFilesPanel.jsx").then(
      (module) => module.ChatFilesPanelApi,
    ),
  {
    loading: DynamicImportReloadButton,
  },
);

export const NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY =
  SharedEnvironment.sharedEnv
    .NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY;

export const initialSyncProgress = {
  phase: SYNC_PHASE.preparing,
  fraction: null,
  completedChats: 0,
  totalChats: null,
};

export const syncPhaseOrder = [
  SYNC_PHASE.preparing,
  SYNC_PHASE.downloading,
  SYNC_PHASE.saving,
  SYNC_PHASE.finishing,
];

export const visibleSyncPhases = [
  SYNC_PHASE.preparing,
  SYNC_PHASE.downloading,
  SYNC_PHASE.saving,
];

export const CHANGELOG_FEED_URL = `${CHANGELOG_URL}feed.json`;
export const pendingFeeds = new Map();
export function getLocaleFlag(locale) {
  return localeFlags[locale] || null;
}

export const localeNativeNames = Object.fromEntries(
  SupportedLocaleCatalog.map(({ locale, nativeName }) => [locale, nativeName]),
);

export const ChatController = createChatController();
const map = new Map();
let promise = Promise.resolve();
export const chatControllers = {
  has: (chatID) => map.has(chatID),
  addChats: async (items) => {
    for (const item of items)
      map.set(item.id, {
        ...item,
        chatID: item.id,
      });
  },
  getChatData: async (chatID) => map.get(chatID),
  getChatDataWithLock: (chatID, task) => {
    const list = promise.then(() => task(map.get(chatID)));
    promise = list.catch(() => {});
    return list;
  },
  bulkUpdateChatFields: (updates) => {
    const list = promise.then(async () => {
      const result = {};
      for (const [key, update] of Object.entries(updates)) {
        const chat = map.get(key);
        if (!chat) continue;
        const callback2Result =
          typeof update == "function" ? await update(chat) : update;
        const updatedChat = {
          ...chat,
          ...callback2Result,
        };
        map.set(key, updatedChat);
        result[key] = updatedChat;
      }
      return result;
    });
    promise = list.catch(() => {});
    return list;
  },
  deleteChatsByIDs: async (items) => {
    for (const item of items) map.delete(item);
  },
};

export const currentYear = new Date().getFullYear();
export const LazyShareChatHtml = dynamic(
  () =>
    import("./sharing/ShareChatHtml.jsx").then(
      (module) => module.ShareChatHtmlApi,
    ),
  {
    loading: DynamicImportReloadButton,
  },
);

export const LazyAgents = dynamic(
  () => import("../agents/AgentsPage.jsx").then((module) => module.AgentsApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="agents" />
    ),
  },
);

export const LazyModels = dynamic(
  () => import("../models/Models.jsx").then((module) => module.ModelsApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="models" />
    ),
  },
);

export const LazyPlugins = dynamic(
  () => import("../plugins/Plugins.jsx").then((module) => module.PluginsApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="plugins" />
    ),
  },
);

export const LazyFiles = dynamic(
  () => import("../attachments/Files.jsx").then((module) => module.FilesApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="files" />
    ),
  },
);

export const LazyMemories = dynamic(
  () => import("../agents/Memories.jsx").then((module) => module.MemoriesApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="memories" />
    ),
  },
);

export const LazyTeams = dynamic(
  () => import("../organization/Teams.jsx").then((module) => module.TeamsApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="teams" />
    ),
  },
);

export const LazyTestPanel = dynamic(
  () =>
    import("../plugins/TestPanel.jsx").then((module) => module.TestPanelApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="test" />
    ),
  },
);

export const LazySettingsPanel = dynamic(
  () =>
    import("../settings/SettingsPanel.jsx").then(
      (module) => module.SettingsPanelApi,
    ),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="settings" />
    ),
  },
);

export const LazySettings = dynamic(
  () => import("../prompts/Settings.jsx").then((module) => module.SettingsApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="prompts" />
    ),
  },
);

if (typeof window !== "undefined") {
  (() => {
    try {
      if (!window.location.href.includes("debug=true")) return;
      if (!window._orginalConsoleDebug) {
        window._orginalConsoleDebug = window.console.debug;
      }
      window.__DEBUG_LOGS = [];
      window.__DEBUG_WARN_SHOWN = false;
      window.console.debug = (...args) => {
        window.__DEBUG_LOGS.push(args);
        window.__DEBUG_LOGS = window.__DEBUG_LOGS.slice(-1e3);
      };
    } catch (error) {
      console.error("error setting up debug logger", error);
    }
  })();
  migrateDefaultModel();
  migrateUserCharacters();
  migrateUserPromptsToIndexedDB();
  migrateUserCharactersToIndexedDB();
  migrateInstalledPluginsToIndexedDB();
  migrateChatList();
  migrateFolderList();
  migrateAnthropicEndpoint();
  normalizeUserProfiles();
  migrateUserProfileHistory();
  migrateDarkThemeToThemeMode();
  migrateSearchKeyToPlugin();
  removeLegacyTokenUsage();
  migrateFolderChatIds();
  restoreBuiltInAgentTypes();
  migrateCustomModels();
  migrateBlobStorage();
  migrateChatAgentReferences();
  migrateDefaultModelParameters();
  migrateProviderSettings();
  migrateInstalledModelIds();
  migrateMessageAnnotations();
  (function () {
    try {
      if (localStorage.getItem(COOKIE_SAMESITE_MIGRATED_KEY)) return;
      for (const { name, expires } of AUTH_COOKIES) {
        const cookieValue = Cookies.get(name);
        if (cookieValue) {
          Cookies.set(name, cookieValue, {
            expires,
            sameSite: "lax",
            secure: true,
          });
        }
      }
      localStorage.setItem(COOKIE_SAMESITE_MIGRATED_KEY, "1");
    } catch {}
  })();
  removeUnusedOpenRouterImages();
}
