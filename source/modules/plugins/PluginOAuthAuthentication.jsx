import "react/jsx-runtime";
import { LocalState } from "../LocalState.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import "@lingui/react";
import "../ui/ConfirmationButton.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import "../ui/ThemedButton.jsx";
import "../icons/ArrowRightIcon.jsx";
import "../ui/SidebarIconButton.jsx";
import "react";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import "../ModelResponse.jsx";
import "../ui/MountEffectHook.jsx";
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
import "./PluginOAuthAuthenticationParts/PluginsOauthDisconnectButtonView.jsx";
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let useOAuthStateStore = LocalState("useOAuthStateStore");
let usePluginOAuthTokens = LocalState("usePluginOAuthTokens");
let useUserPluginSettings = LocalState("useUserPluginSettings");
import { PluginUserSettingEntriesView } from "./PluginOAuthAuthenticationParts/PluginUserSettingEntriesView.jsx";
let messageLkE00_ = {
  id: "lkE00_",
};
import { PluginUUIDOnAuthenticatedView } from "./PluginOAuthAuthenticationParts/PluginUUIDOnAuthenticatedView.jsx";
let useUserPluginSettings2 = LocalState("useUserPluginSettings");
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
  LoadingSpinnerApi,
  useOAuthStateStore,
  usePluginOAuthTokens,
  useUserPluginSettings,
  UuidUtilitiesApi,
  ChatUtilitiesApi,
  messageLkE00_,
};
export { PluginOAuthAuthentication };
