// Runs once, when the workspace page loads: brings data saved by older versions up to date.
import { migrateDefaultModel } from "../../services/storage/migrations/migrateDefaultModel.ts";
import { migrateUserCharacters } from "../../services/storage/migrations/migrateUserCharacters.ts";
import { migrateChatList } from "../../services/storage/migrations/migrateChatList.ts";
import { migrateFolderList } from "../../services/storage/migrations/migrateFolderList.ts";
import { migrateAnthropicEndpoint } from "../../services/storage/migrations/migrateAnthropicEndpoint.ts";
import { normalizeUserProfiles } from "../../services/storage/migrations/normalizeUserProfiles.ts";
import { migrateUserProfileHistory } from "../../services/storage/migrations/migrateUserProfileHistory.ts";
import { migrateSearchKeyToPlugin } from "../../services/storage/migrations/migrateSearchKeyToPlugin.ts";
import { removeLegacyTokenUsage } from "../../features/chat/generation/tokenUsage.ts";
import { migrateFolderChatIds } from "../../services/storage/migrations/migrateFolderChatIds.ts";
import { restoreBuiltInAgentTypes } from "../../services/storage/migrations/restoreBuiltInAgentTypes.ts";
import { migrateCustomModels } from "../../services/storage/migrations/migrateCustomModels.ts";
import { migrateBlobStorage } from "../../services/storage/migrations/migrateBlobStorage.ts";
import { migrateChatAgentReferences } from "../../services/storage/migrations/migrateChatAgentReferences.ts";
import { migrateDefaultModelParameters } from "../../services/storage/migrations/migrateDefaultModelParameters.ts";
import { migrateProviderSettings } from "../../services/storage/migrations/migrateProviderSettings.ts";
import { migrateInstalledModelIds } from "../../services/storage/migrations/migrateInstalledModelIds.ts";
import { migrateMessageAnnotations } from "../../services/storage/migrations/migrateMessageAnnotations.ts";
import { removeUnusedOpenRouterImages } from "../../services/storage/migrations/removeUnusedOpenRouterImages.ts";
import {
  migrateUserPromptsToIndexedDB,
  migrateUserCharactersToIndexedDB,
  migrateInstalledPluginsToIndexedDB,
  migrateDarkThemeToThemeMode,
} from "../../services/storage/legacyStorage.ts";
import Cookies from "js-cookie";
import { COOKIE_SAMESITE_MIGRATED_KEY } from "../../features/authentication/authenticationConstants.ts";
import { AUTH_COOKIES } from "../../features/authentication/AUTH_COOKIES.ts";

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
    window.console.debug = (...args: any[]) => {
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
