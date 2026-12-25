import { PluginEditorActions } from "./PluginEditorActions.jsx";
import { BuiltInPluginActions } from "./BuiltInPluginActions.jsx";
import { PluginDetailsSection } from "./editor/sections/PluginDetailsSection.jsx";
import { PluginUserSettingsSection } from "./editor/sections/PluginUserSettingsSection.jsx";
import { PluginAuthenticationSection } from "./editor/sections/PluginAuthenticationSection.jsx";
import { PluginPermissionsSection } from "./editor/sections/PluginPermissionsSection.jsx";
import { PluginContextSection } from "./editor/sections/PluginContextSection.jsx";
import { PluginFunctionsSection } from "./editor/sections/PluginFunctionsSection.jsx";
import { PluginJsonSection } from "./editor/sections/PluginJsonSection.jsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { OpenBookIcon } from "../../shared/icons/OpenBookIcon.jsx";
import { PluginsEditorModeTab } from "./editor/PluginsEditorModeTab.jsx";
import { authTypeOptions, PluginValidationError } from "./pluginsHelpers.js";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.jsx";

import { getPluginFunctions } from "../../services/storage/ChatStorage.js";
import { ERROR_NOTICE_CLASS } from "../../shared/ui/AccountFormStyles.js";

import { InlineLink } from "../../shared/ui/InlineLink.jsx";
import { v4 as uuidv4 } from "uuid";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { validateUserSettings } from "./pluginDefinitions.js";
import { runHTTPAction } from "../chat/generation/runHTTPAction.js";
import PluginImportAndValidation from "./PluginImportAndValidation.js";
import { resolveVariableDefaults } from "./Toolbox.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useCallback, useMemo, useState } from "react";
import stableStringify from "fast-json-stable-stringify";
import { PluginPreview } from "./PluginPreview.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Box } from "../../shared/ui/Box.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import {
  NeedHelpCreatingPluginsRow,
  PreviewOutdatedRow,
  ShowPluginPreviewSection,
} from "./PluginEditorElements.jsx";

export function PluginEditor({
  plugin,
  onCanceled,
  onSaved,
  isAdmin,
  loading,
  httpActionTestFunction,
  extraHTTPActionVariables = [],
  readOnly,
  showTypingMindCustomAds = false,
  isSystemPlugin = false,
  onDuplicated,
  sharedOAuthConnections,
}) {
  const { i18n, _ } = useLingui();
  const authenticationTypeOptions = authTypeOptions.map(({ labelMsg, ...rest }) => ({
    ...rest,
    label: labelMsg ? i18n._(labelMsg) : rest.label,
  }));
  const [previewPlugin, setPreviewPlugin] = useState(null);
  const [previewKey, setPreviewKey] = useState(null);
  const tabList = [
    {
      id: "manually",
      label: _({
        id: "a9Ogao" /* Interactive Editor */,
      }),
    },
    {
      id: "json",
      label: _({
        id: "legu7S" /* JSON Editor */,
      }),
    },
  ];
  const [tabID, setTabID] = useState("manually");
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
  const runTestHttpAction = async (httpActionToTest, testVariables = {}) => {
    let parsedVariables;
    try {
      parsedVariables = userSettingsJSON && JSON.parse(userSettingsJSON);
    } catch (error) {
      throw Error(
        _({
          id: "D3udar" /* User Settings must be a valid JSON. */,
        }),
      );
    }
    const options = {
      ...resolveVariableDefaults({}, parsedVariables || []),
      ...testVariables,
    };
    PluginImportAndValidation.validateHTTPAction(httpActionToTest);
    return httpActionTestFunction
      ? await httpActionTestFunction(httpActionToTest, options)
      : await runHTTPAction(httpActionToTest, options);
  };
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
  return (
    <Stack space="6" px="0.5">
      <WrappingRow align="center" justify="between" gap="3">
        <NeedHelpCreatingPluginsRow>
          <OpenBookIcon className="w-4 h-4 shrink-0" />
          <span>
            <Trans id="KwhrYp" /* Need help creating plugins? */ />
          </span>
          <InlineLink
            data-element-id="plugins-editor-docs-link"
            href={links?.pluginsDocs || "/plugins-docs"}
            target="_blank"
            rel="noreferrer"
          >
            <Trans id="MWCRtg" /* Read Developer Documentation */ />
          </InlineLink>
        </NeedHelpCreatingPluginsRow>
        {isAdmin ? (
          <PluginEditorActions
            error={error}
            plugin={plugin}
            onCanceled={onCanceled}
            onSave={saveBuiltPlugin}
            loading={loading}
            readOnly={readOnly}
            isAdmin={isAdmin}
          />
        ) : (
          <>
            <BuiltInPluginActions
              isSystemPlugin={isSystemPlugin}
              plugin={plugin}
              onDuplicated={onDuplicated}
              onCanceled={onCanceled}
              onSave={saveBuiltPlugin}
            />
            {error ? (
              <Stack fullWidth className={joinClassNames(ERROR_NOTICE_CLASS)}>
                {error}
              </Stack>
            ) : null}
          </>
        )}
      </WrappingRow>
      <ResponsiveGrid
        columns={{
          base: 1,
          sm: 2,
        }}
        gap={4}
        mb="8"
      >
        <PluginsEditorModeTab
          isSystemPlugin={isSystemPlugin}
          plugin={plugin}
          tabList={tabList}
          tabID={tabID}
          setTabID={setTabID}
          loading={loading}
          details={
            <PluginDetailsSection
              loading={loading}
              readOnly={readOnly}
              _={_}
              pluginTitle={pluginTitle}
              setPluginTitle={setPluginTitle}
              iconURL={editedIconURL}
              setIconURL={setEditedIconURL}
              overviewMarkdown={draftOverview}
              setDraftOverview={setDraftOverview}
            />
          }
          userSettings={
            <PluginUserSettingsSection
              userSettingsJSON={userSettingsJSON}
              _={_}
              links={links}
              setUserSettingsJSON={setUserSettingsJSON}
              loading={loading}
              readOnly={readOnly}
            />
          }
          authentication={
            <PluginAuthenticationSection
              authenticationTypeOptions={authenticationTypeOptions}
              authenticationType={draftAuthenticationType}
              _={_}
              setDraftAuthenticationType={setDraftAuthenticationType}
              loading={loading}
              readOnly={readOnly}
              links={links}
              oauthConfig={oauthConfig}
              setOauthConfig={setOauthConfig}
              setSharedOAuthConnectionID={setSharedOAuthConnectionID}
              sharedOAuthConnectionID={sharedOAuthConnectionID}
              sharedOAuthConnections={sharedOAuthConnections}
              isAdmin={isAdmin}
              showTypingMindCustomAds={showTypingMindCustomAds}
            />
          }
          permissionList={
            <PluginPermissionsSection
              permissions={permissions}
              _={_}
              setPermissions={setPermissions}
              loading={loading}
              readOnly={readOnly}
            />
          }
          context={
            <PluginContextSection
              dynamicContextEndpoints={dynamicContextEndpoints}
              _={_}
              setDynamicContextEndpoints={setDynamicContextEndpoints}
              loading={loading}
              readOnly={readOnly}
              additionalVariables={additionalVariables}
            />
          }
          functions={
            <PluginFunctionsSection
              getPluginFunctions={resolvedFunctions}
              loading={loading}
              readOnly={readOnly}
              additionalVariables={additionalVariables}
              links={links}
              runTestHttpAction={runTestHttpAction}
              pluginFunctionID={pluginFunctionID}
              pluginFunctions={draftFunctions}
              setDraftFunctions={setDraftFunctions}
              setPluginFunctionID={setPluginFunctionID}
            />
          }
          jsonEditor={
            <PluginJsonSection
              pluginJSON={pluginJSON}
              setPluginJSON={setPluginJSON}
              error={error}
              setError={setError}
              extraHTTPActionVariables={extraHTTPActionVariables}
              runTestHttpAction={runTestHttpAction}
            />
          }
        />
        <Stack fullWidth className="min-h-[calc(100vh-50px)]" pb="2">
          <Column fullHeight gap="4">
            <Box tone="strong" textSize="base" weight="semibold">
              <Trans id="A7RLct" /* Test & preview */ />
            </Box>
            {previewPlugin ? (
              <Stack position="relative" grow className="min-h-[calc(100vh-50px)]">
                {hasUnsavedChanges ? (
                  <PreviewOutdatedRow>
                    <Text tone="amber" weight="semibold">
                      <Trans id="ZSVW8C" /* Preview outdated */ />
                    </Text>
                    <ThemedButton
                      data-element-id="plugins-editor-refresh-preview-button"
                      theme="light-slate"
                      onClick={savePlugin}
                    >
                      <RefreshIcon className="w-4 h-4" />
                      <span>
                        <Trans id="HpK_8d" /* Reload */ />
                      </span>
                    </ThemedButton>
                  </PreviewOutdatedRow>
                ) : null}
                <PluginPreview plugin={previewPlugin} key={previewKey} />
              </Stack>
            ) : (
              <ShowPluginPreviewSection>
                <ThemedButton
                  data-element-id="plugins-editor-show-preview-button"
                  theme="slate"
                  onClick={savePlugin}
                >
                  <Trans id="Ytze2W" /* Show plugin preview */ />
                </ThemedButton>
              </ShowPluginPreviewSection>
            )}
          </Column>
        </Stack>
      </ResponsiveGrid>
    </Stack>
  );
}
