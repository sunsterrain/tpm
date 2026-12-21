import "react/jsx-runtime";
import { LocalState_f } from "../LocalState.jsx";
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
let useOAuthStateStore = LocalState_f("useOAuthStateStore");
let usePluginOAuthTokens = LocalState_f("usePluginOAuthTokens");
let useUserPluginSettings = LocalState_f("useUserPluginSettings");
import { PluginUserSettingEntriesView } from "./PluginOAuthAuthenticationParts/PluginUserSettingEntriesView.jsx";
let j = {
  id: "lkE00_"
};
import { PluginUUIDOnAuthenticatedView } from "./PluginOAuthAuthenticationParts/PluginUUIDOnAuthenticatedView.jsx";
let useUserPluginSettings2 = LocalState_f("useUserPluginSettings");
function PluginOAuthAuthentication_f({
  plugin,
  onAuthenticated
}) {
  let [userPluginSettings2] = useUserPluginSettings2({}),
    r = userPluginSettings2?.[plugin.id] || {};
  return "AUTH_TYPE_OAUTH" === plugin.authenticationType ? plugin.isServerPlugin ? <PluginUUIDOnAuthenticatedView pluginUUID={plugin.uuid} onAuthenticated={onAuthenticated} /> : <PluginUserSettingEntriesView plugin={plugin} userSettingEntries={r} onAuthenticated={onAuthenticated} /> : null;
}
export { LoadingSpinnerApi, useOAuthStateStore, usePluginOAuthTokens, useUserPluginSettings, UuidUtilitiesApi, ChatUtilitiesApi, j };
export { PluginOAuthAuthentication_f };
