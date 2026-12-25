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
const tryAgainLaterMessage = {
  id: "lkE00_" /* Something went wrong. Please try again later. */,
};
import { PluginOAuthStatus } from "./PluginOAuthAuthenticationParts/PluginOAuthStatus.jsx";
const useStoredUserPluginSettings = createPersistedState(
  "useUserPluginSettings",
);
function PluginOAuthAuthentication({ plugin, onAuthenticated }) {
  const [userPluginSettings] = useStoredUserPluginSettings({});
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
  tryAgainLaterMessage,
};
export { PluginOAuthAuthentication };
