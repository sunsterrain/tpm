import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { ConfirmationButtonApi as ConfirmationButtonApiImport } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { ArrowRightIconApi as ArrowRightIconApiImport } from "../icons/ArrowRightIcon.jsx";
import { SidebarIconButtonApi as SidebarIconButtonApiImport } from "../ui/SidebarIconButton.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ModelResponseSection7 as ModelResponseSection7Import } from "../ModelResponse.jsx";
import { MountEffectHookApi as MountEffectHookApiImport } from "../ui/MountEffectHook.jsx";
let PluginOAuthAuthenticationApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LocalStateApi = LocalStateApiImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var LinguiReact = LinguiReactImport;
var ConfirmationButtonApi = ConfirmationButtonApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ThemedButtonApi = ThemedButtonApiImport;
var ArrowRightIconApi = ArrowRightIconApiImport;
var SidebarIconButtonApi = SidebarIconButtonApiImport;
import { PluginsOauthDisconnectButtonView } from "./PluginOAuthAuthenticationParts/PluginsOauthDisconnectButtonView.jsx";
var React = ReactImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var ModelResponseSection7 = ModelResponseSection7Import;
let useOAuthStateStore = (0, LocalStateApi.f)("useOAuthStateStore");
let usePluginOAuthTokens = (0, LocalStateApi.f)("usePluginOAuthTokens");
let useUserPluginSettings = (0, LocalStateApi.f)("useUserPluginSettings");
import { PluginUserSettingEntriesView } from "./PluginOAuthAuthenticationParts/PluginUserSettingEntriesView.jsx";
var MountEffectHookApi = MountEffectHookApiImport;
let j = {
  id: "lkE00_"
};
import { PluginUUIDOnAuthenticatedView } from "./PluginOAuthAuthenticationParts/PluginUUIDOnAuthenticatedView.jsx";
let useUserPluginSettings2 = (0, LocalStateApi.f)("useUserPluginSettings");
PluginOAuthAuthenticationApi = {
  f: function ({
    plugin,
    onAuthenticated
  }) {
    let [userPluginSettings2] = useUserPluginSettings2({}),
      r = userPluginSettings2?.[plugin.id] || {};
    return "AUTH_TYPE_OAUTH" === plugin.authenticationType ? plugin.isServerPlugin ? <PluginUUIDOnAuthenticatedView pluginUUID={plugin.uuid} onAuthenticated={onAuthenticated} /> : <PluginUserSettingEntriesView plugin={plugin} userSettingEntries={r} onAuthenticated={onAuthenticated} /> : null;
  }
};
export { PluginOAuthAuthenticationApi };
export { LoadingSpinnerApi, SidebarIconButtonApi, LinguiReact, ConfirmationButtonApi, ThemedButtonApi, ArrowRightIconApi, useOAuthStateStore, usePluginOAuthTokens, useUserPluginSettings, ModelResponseSection7, UuidUtilitiesApi, ChatUtilitiesApi, j, MountEffectHookApi };
