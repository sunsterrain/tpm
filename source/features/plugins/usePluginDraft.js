import { useState, useMemo, useCallback } from "react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.js";
import { PluginValidationError } from "./pluginsHelpers.js";
import PluginImportAndValidation from "./PluginImportAndValidation.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import stableStringify from "fast-json-stable-stringify";
import { toast } from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { buildPluginFromDraft } from "./buildPluginFromDraft.js";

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
  const buildPlugin = useCallback(
    () =>
      buildPluginFromDraft({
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
      }),
    [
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
    ],
  );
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
