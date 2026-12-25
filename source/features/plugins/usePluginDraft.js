import { useState, useMemo, useCallback } from "react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.js";
import { PluginValidationError } from "./pluginsHelpers.js";
import { validateUserSettings } from "./pluginDefinitions.js";
import PluginImportAndValidation from "./PluginImportAndValidation.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import stableStringify from "fast-json-stable-stringify";
import { toast } from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";

/** The plugin being edited: its fields, the checks on them, and saving. */
export function usePluginDraft({
  plugin,
  tabID,
  _,
  onSaved,
  i18n,
  extraHTTPActionVariables,
  previewPlugin,
  setPreviewPlugin,
  setPreviewKey,
}) {
  const [draftFunctions, setDraftFunctions] = useState(plugin.pluginFunctions || []);
  const [permissions, setPermissions] = useState(plugin.permissions || []);
  const [pluginTitle, setPluginTitle] = useState(plugin.title);
  const [editedIconURL, setEditedIconURL] = useState(plugin.iconURL);
  const [draftOverview, setDraftOverview] = useState(plugin.overviewMarkdown);
  const [userSettingsJSON, setUserSettingsJSON] = useState(
    plugin.userSettings ? JSON.stringify(plugin.userSettings, null, 2) : null,
  );
  const [dynamicContextEndpoints, setDynamicContextEndpoints] = useState(
    plugin.dynamicContextEndpoints || [],
  );
  const [draftAuthenticationType, setDraftAuthenticationType] = useState(
    plugin.authenticationType || "AUTH_TYPE_NONE",
  );
  const [oauthConfig, setOauthConfig] = useState(plugin.oauthConfig || null);
  const [sharedOAuthConnectionID, setSharedOAuthConnectionID] = useState(
    plugin.sharedOAuthConnectionID || null,
  );
  const [error, setError] = useState(null);
  const [pluginFunctionID, setPluginFunctionID] = useState(null);
  const [pluginJSON, setPluginJSON] = useState(plugin ? JSON.stringify(plugin, null, 2) : "");
  const { links } = useChatRuntimeContext().serverHostConfig || {};
  const resolvedFunctions = useMemo(
    () =>
      getPluginFunctions({
        ...plugin,
        pluginFunctions: draftFunctions,
      }),
    [draftFunctions, plugin],
  );
  const buildPlugin = useCallback(() => {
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
      } catch (error) {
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
      } catch (error) {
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
      PluginImportAndValidation.parsedVariablesFromSpec({}, userSettings)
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
      } catch (error) {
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
  }, [
    tabID,
    pluginTitle,
    editedIconURL,
    draftOverview,
    userSettingsJSON,
    dynamicContextEndpoints,
    permissions,
    draftAuthenticationType,
    oauthConfig,
    sharedOAuthConnectionID,
    plugin,
    pluginJSON,
    draftFunctions,
    resolvedFunctions,
    _,
  ]);
  const saveBuiltPlugin = () => {
    setError("");
    try {
      const builtPlugin = buildPlugin();
      onSaved(builtPlugin);
    } catch (error) {
      if (error instanceof PluginValidationError) {
        setError(
          handleI18nMessage({
            i18n,
            message: error.message,
          }),
        );
        return;
      }
      throw error;
    }
  };
  const additionalVariables = [
    ...PluginImportAndValidation.parsedVariablesFromSpec(null, userSettingsJSON),
    ...extraHTTPActionVariables,
    ...(draftAuthenticationType === "AUTH_TYPE_OAUTH" ? ["OAUTH_PLUGIN_ACCESS_TOKEN"] : []),
  ];
  const draftPlugin = useMemo(() => {
    try {
      return buildPlugin();
    } catch (error) {
      return null;
    }
  }, [buildPlugin]);
  const hasUnsavedChanges = useMemo(
    () => previewPlugin && stableStringify(draftPlugin) !== stableStringify(previewPlugin),
    [draftPlugin, previewPlugin],
  );
  const savePlugin = () => {
    let plugin;
    try {
      plugin = buildPlugin();
    } catch (error) {
      if (error instanceof PluginValidationError) {
        toast.error(
          _({
            id: "rlmIaD" /* Cannot preview plugin: {0} */,
            values: {
              0: handleI18nMessage({
                i18n,
                message: error.message,
              }),
            },
          }),
        );
        return;
      }
      throw error;
    }
    setPreviewPlugin(plugin);
    setPreviewKey(uuidv4());
  };
  return {
    draftFunctions,
    setDraftFunctions,
    permissions,
    setPermissions,
    pluginTitle,
    setPluginTitle,
    editedIconURL,
    setEditedIconURL,
    draftOverview,
    setDraftOverview,
    userSettingsJSON,
    setUserSettingsJSON,
    dynamicContextEndpoints,
    setDynamicContextEndpoints,
    draftAuthenticationType,
    setDraftAuthenticationType,
    oauthConfig,
    setOauthConfig,
    sharedOAuthConnectionID,
    setSharedOAuthConnectionID,
    error,
    setError,
    pluginFunctionID,
    setPluginFunctionID,
    pluginJSON,
    setPluginJSON,
    links,
    resolvedFunctions,
    saveBuiltPlugin,
    additionalVariables,
    hasUnsavedChanges,
    savePlugin,
  };
}
