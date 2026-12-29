import type { Plugin, Translate } from "../../shared/types";
import { PluginValidationError } from "./pluginsHelpers.ts";
import { validateUserSettings } from "./pluginDefinitions.ts";
import PluginImportAndValidation from "./PluginImportAndValidation.ts";
import type { DynamicContextEndpoint, PluginFunction } from "../../shared/types";

/** Turn the fields of the editor into a plugin. Throws a message for the user when a field is not valid. */
export function buildPluginFromDraft({
  tabID,
  pluginJSON,
  _,
  pluginTitle,
  editedIconURL,
  draftOverview,
  dynamicContextEndpoints,
  permissions,
  draftAuthenticationType,
  oauthConfig,
  sharedOAuthConnectionID,
  resolvedFunctions,
  plugin,
  draftFunctions,
  userSettingsJSON,
}: {
  tabID: string;
  pluginJSON: string;
  _: Translate;
  pluginTitle: string;
  editedIconURL: string | undefined;
  draftOverview: string | undefined;
  dynamicContextEndpoints: DynamicContextEndpoint[];
  permissions: string[];
  draftAuthenticationType: Record<string, any> | string;
  oauthConfig: Record<string, any> | null;
  sharedOAuthConnectionID: string | null;
  resolvedFunctions: Record<string, any>[];
  plugin: Plugin;
  draftFunctions: PluginFunction[];
  userSettingsJSON: string | null;
}) {
  let id;
  let title;
  let iconURL;
  let overviewMarkdown;
  let userSettings;
  let authenticationType;
  let parsedOAuthConfig;
  let parsedDynamicContextEndpoints;
  let parsedPermissions;
  let parsedSharedOAuthConnectionID;
  let pluginFunctions;
  let pluginFunction;
  if (tabID === "json") {
    try {
      const parsed = JSON.parse(pluginJSON);
      ({
        id,
        title,
        iconURL,
        overviewMarkdown,
        userSettings,
        authenticationType = "AUTH_TYPE_NONE",
        oauthConfig: parsedOAuthConfig,
        dynamicContextEndpoints: parsedDynamicContextEndpoints,
        permissions: parsedPermissions,
        sharedOAuthConnectionID: parsedSharedOAuthConnectionID,
        pluginFunctions,
        ...pluginFunction
      } = parsed);
      if (!(pluginFunctions && Array.isArray(pluginFunctions))) {
        pluginFunctions = [
          {
            id: "LEGACY_DEFAULT_FUNCTION",
            name: pluginFunction.openaiSpec?.name || "Function",
            openaiSpec: pluginFunction.openaiSpec,
            code: pluginFunction.code,
            networkAccess: pluginFunction.networkAccess,
            implementationType: pluginFunction.implementationType,
            httpAction: pluginFunction.httpAction,
            outputType: pluginFunction.outputType,
            mcpDetails: pluginFunction.mcpDetails,
          },
        ];
      }
    } catch (error: any) {
      console.error(error);
      throw new PluginValidationError(
        _({
          id: "w-QKui" /* Invalid plugin definition. Please check your JSON. */,
        }),
      );
    }
  } else {
    title = pluginTitle;
    iconURL = editedIconURL;
    overviewMarkdown = draftOverview;
    parsedDynamicContextEndpoints = dynamicContextEndpoints;
    parsedPermissions = permissions;
    authenticationType = draftAuthenticationType;
    parsedOAuthConfig = oauthConfig;
    parsedSharedOAuthConnectionID = sharedOAuthConnectionID;
    pluginFunctions = resolvedFunctions;
    id = plugin.id || plugin.uuid;
    if (
      !(
        plugin.id ||
        draftFunctions?.length !== 1 ||
        draftFunctions[0].id !== "LEGACY_DEFAULT_FUNCTION"
      )
    ) {
      id = draftFunctions[0].openaiSpec?.name || plugin.uuid;
    }
    try {
      if (userSettingsJSON?.trim()) {
        userSettings = JSON.parse(userSettingsJSON);
        validateUserSettings(userSettings);
      }
    } catch (error: any) {
      console.error(error);
      throw new PluginValidationError(
        _({
          id: "Tri-cM" /* Invalid User Settings. Please check your JSON. */,
        }),
      );
    }
  }
  if (!title)
    throw new PluginValidationError(
      _({
        id: "4od74D" /* Plugin name is required. */,
      }),
    );
  if (
    PluginImportAndValidation.parsedVariablesFromSpec({} as any, userSettings)
      .map((item) => `{${item}}`)
      .some((item) => !item.match(PluginImportAndValidation.PLUGIN_VARIABLES_REGEX))
  )
    throw new PluginValidationError(
      _({
        id: "0PQOqS" /* Variable names in the User Settings must consist of only letters and numbers, without spac... */,
      }),
    );
  if (userSettings) {
    try {
      validateUserSettings(userSettings);
    } catch (error: any) {
      throw new PluginValidationError(error.message);
    }
  }
  return {
    ...plugin,
    ...pluginFunction,
    implementationType: undefined,
    openaiSpec: undefined,
    code: undefined,
    networkAccess: undefined,
    httpAction: undefined,
    mcpDetails: undefined,
    outputType: undefined,
    uuid: plugin.uuid,
    id,
    title,
    iconURL,
    overviewMarkdown,
    userSettings: userSettings || null,
    authenticationType,
    pluginFunctions,
    oauthConfig: parsedOAuthConfig,
    sharedOAuthConnectionID: parsedSharedOAuthConnectionID,
    dynamicContextEndpoints: parsedDynamicContextEndpoints,
    permissions: parsedPermissions,
    syncedAt: null,
  };
}
