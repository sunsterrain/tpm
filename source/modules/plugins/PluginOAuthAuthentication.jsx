import "react/jsx-runtime";
import { createPersistedState } from "../LocalState.jsx";
import "@lingui/react";
import "../ui/ConfirmationButton.jsx";
import "../icons/LoadingSpinner.jsx";
import "../ui/ThemedButton.jsx";
import "../icons/ArrowRightIcon.jsx";
import "../ui/SidebarIconButton.jsx";
import "react";
import "../ChatUtilities.jsx";
import "../ModelResponse.jsx";
import "../ui/MountEffectHook.jsx";
import "./PluginOAuthAuthenticationParts/PluginsOauthDisconnectButtonView.jsx";
let useOAuthStateStore = createPersistedState("useOAuthStateStore");
let usePluginOAuthTokens = createPersistedState("usePluginOAuthTokens");
let useUserPluginSettings = createPersistedState("useUserPluginSettings");
import { PluginUserSettingEntriesView } from "./PluginOAuthAuthenticationParts/PluginUserSettingEntriesView.jsx";
let messageLkE00_ = {
  id: "lkE00_",
};
import { PluginUUIDOnAuthenticatedView } from "./PluginOAuthAuthenticationParts/PluginUUIDOnAuthenticatedView.jsx";
let useUserPluginSettings2 = createPersistedState("useUserPluginSettings");
function PluginOAuthAuthentication({ plugin, onAuthenticated }) {
  let [userPluginSettings2] = useUserPluginSettings2({}),
    userSettingEntries = userPluginSettings2?.[plugin.id] || {};
  return plugin.authenticationType === "AUTH_TYPE_OAUTH" ? (
    plugin.isServerPlugin ? (
      <PluginUUIDOnAuthenticatedView
        pluginUUID={plugin.uuid}
        onAuthenticated={onAuthenticated}
      />
    ) : (
      <PluginUserSettingEntriesView
        plugin={plugin}
        userSettingEntries={userSettingEntries}
        onAuthenticated={onAuthenticated}
      />
    )
  ) : null;
}
export {
  useOAuthStateStore,
  usePluginOAuthTokens,
  useUserPluginSettings,
  messageLkE00_,
};
export { PluginOAuthAuthentication };
