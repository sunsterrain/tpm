import { createPersistedState } from "../LocalState.jsx";
import "@lingui/react";
import "../ui/ConfirmationButton.jsx";
import "../icons/LoadingSpinner.jsx";
import "../ui/ThemedButton.jsx";
import "../icons/ArrowRightIcon.jsx";
import "../ui/SidebarIconButton.jsx";
import "../ChatUtilities.jsx";
import "../ModelResponse.jsx";
import "../ui/MountEffectHook.jsx";
import "./PluginOAuthAuthenticationParts/PluginsOauthDisconnectButton.jsx";
const useOAuthStateStore = createPersistedState("useOAuthStateStore");
const usePluginOAuthTokens = createPersistedState("usePluginOAuthTokens");
const useUserPluginSettings = createPersistedState("useUserPluginSettings");
import { PluginUserSettingEntriesView } from "./PluginOAuthAuthenticationParts/PluginUserSettingEntriesView.jsx";
const messageLkE00_ = {
  id: "lkE00_" /* Something went wrong. Please try again later. */,
};
import { PluginOAuthStatus } from "./PluginOAuthAuthenticationParts/PluginOAuthStatus.jsx";
const useUserPluginSettings2 = createPersistedState("useUserPluginSettings");
function PluginOAuthAuthentication({ plugin, onAuthenticated }) {
  const [userPluginSettings] = useUserPluginSettings2({});
  const userSettingEntries = userPluginSettings?.[plugin.id] || {};
  if (plugin.authenticationType !== "AUTH_TYPE_OAUTH") {
    return null;
  }
  if (plugin.isServerPlugin) {
    return (
      <PluginOAuthStatus
        pluginUUID={plugin.uuid}
        onAuthenticated={onAuthenticated}
      />
    );
  }
  return (
    <PluginUserSettingEntriesView
      plugin={plugin}
      userSettingEntries={userSettingEntries}
      onAuthenticated={onAuthenticated}
    />
  );
}
export {
  useOAuthStateStore,
  usePluginOAuthTokens,
  useUserPluginSettings,
  messageLkE00_,
};
export { PluginOAuthAuthentication };
