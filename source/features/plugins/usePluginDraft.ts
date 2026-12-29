import type { Dispatch } from "react";
import type { I18n } from "@lingui/core";
import type { Plugin, Translate } from "../../shared/types";
import { useState, useMemo, useCallback } from "react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.ts";
import { PluginValidationError } from "./pluginsHelpers.ts";
import PluginImportAndValidation from "./PluginImportAndValidation.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import stableStringify from "fast-json-stable-stringify";
import { toast } from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { buildPluginFromDraft } from "./buildPluginFromDraft.ts";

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
}: {
  plugin: Plugin;
  tabID: string;
  _: Translate;
  onSaved: (event: any[]) => void;
  i18n: I18n;
  extraHTTPActionVariables: any[];
  previewPlugin: any;
  setPreviewPlugin: Dispatch<any>;
  setPreviewKey: (value: string) => void;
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
  const [error, setError] = useState<string | null>(null);
  const [pluginFunctionID, setPluginFunctionID] = useState<string | null>(null);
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
    ...PluginImportAndValidation.parsedVariablesFromSpec(null as any, userSettingsJSON!),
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
