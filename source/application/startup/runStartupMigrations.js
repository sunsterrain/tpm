// Runs once, when the workspace page loads: brings data saved by older versions up to date.
import { migrateDefaultModel } from "../../services/storage/migrations/migrateDefaultModel.js";
import { migrateUserCharacters } from "../../services/storage/migrations/migrateUserCharacters.js";
import { migrateChatList } from "../../services/storage/migrations/migrateChatList.js";
import { migrateFolderList } from "../../services/storage/migrations/migrateFolderList.js";
import { migrateAnthropicEndpoint } from "../../services/storage/migrations/migrateAnthropicEndpoint.js";
import { normalizeUserProfiles } from "../../services/storage/migrations/normalizeUserProfiles.js";
import { migrateUserProfileHistory } from "../../services/storage/migrations/migrateUserProfileHistory.js";
import { migrateSearchKeyToPlugin } from "../../services/storage/migrations/migrateSearchKeyToPlugin.js";
import { removeLegacyTokenUsage } from "../../features/chat/generation/tokenUsage.js";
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
import {
  migrateUserPromptsToIndexedDB,
  migrateUserCharactersToIndexedDB,
  migrateInstalledPluginsToIndexedDB,
  migrateDarkThemeToThemeMode,
} from "../../services/storage/legacyStorage.js";
import Cookies from "js-cookie";
import { COOKIE_SAMESITE_MIGRATED_KEY } from "../../features/authentication/authenticationConstants.js";
import { AUTH_COOKIES } from "../../features/authentication/AUTH_COOKIES.js";

function migrateAuthCookies() {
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
}

function installDebugLogger() {
  try {
    if (!window.location.href.includes("debug=true")) return;
    if (!window._orginalConsoleDebug) {
      window._orginalConsoleDebug = window.console.debug;
    }
    window.__DEBUG_LOGS = [];
    window.__DEBUG_WARN_SHOWN = false;
    window.console.debug = (...args) => {
      window.__DEBUG_LOGS.push(args);
      window.__DEBUG_LOGS = window.__DEBUG_LOGS.slice(-1000);
    };
  } catch (error) {
    console.error("error setting up debug logger", error);
  }
}

if (typeof window !== "undefined") {
  installDebugLogger();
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
  migrateAuthCookies();
  removeUnusedOpenRouterImages();
}
