import { CheckIcon } from "../icons/CheckIcon.jsx";
import { OverlappingSquaresIcon } from "../icons/OverlappingSquaresIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { OpenBookIcon } from "../icons/OpenBookIcon.jsx";
import { PluginsEditorModeTab } from "./PluginEditorViews/PluginsEditorModeTab.jsx";
import { authTypeOptions, PluginValidationError } from "../Plugins.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import {
  ERROR_NOTICE_CLASS,
  WARNING_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { ErrorNotice } from "../components/ui/ErrorNotice.jsx";
import { InlineLink } from "../components/ui/InlineLink.jsx";
import { v4 as uuidv4 } from "uuid";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { validateUserSettings } from "../ChatUtilities.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { runHTTPAction } from "../ModelResponse.jsx";
import PluginImportAndValidation from "../plugins/PluginImportAndValidation.jsx";
import { resolveVariableDefaults } from "../Toolbox.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useCallback, useMemo, useState } from "react";
import stableStringify from "fast-json-stable-stringify";
import "./ParserOverridingErrorMessageView.jsx";
import "./PluginsOauthDocsLink.jsx";
import "./PluginFunctions.jsx";
import "./PluginsJsonDocsLink.jsx";
import { PluginsPreviewSettingsButton } from "./PluginsPreviewSettingsButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Text } from "../components/ui/Text.jsx";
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
  const mapped = authTypeOptions.map(({ labelMsg, ...rest }) => ({
    ...rest,
    label: labelMsg ? i18n._(labelMsg) : rest.label,
  }));
  const [plugin2, setPlugin] = useState(null);
  const [state, setState] = useState(null);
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
  const [pluginFunctions2, setPluginFunctions2] = useState(
    plugin.pluginFunctions || [],
  );
  const [permissions, setPermissions] = useState(plugin.permissions || []);
  const [pluginTitle, setPluginTitle] = useState(plugin.title);
  const [src, setSrc] = useState(plugin.iconURL);
  const [overviewMarkdown2, setOverviewMarkdown2] = useState(
    plugin.overviewMarkdown,
  );
  const [json, setJson] = useState(
    plugin.userSettings ? JSON.stringify(plugin.userSettings, null, 2) : null,
  );
  const [dynamicContextEndpoints, setDynamicContextEndpoints] = useState(
    plugin.dynamicContextEndpoints || [],
  );
  const [authenticationType2, setAuthenticationType2] = useState(
    plugin.authenticationType || "AUTH_TYPE_NONE",
  );
  const [oauthConfig, setOauthConfig] = useState(plugin.oauthConfig || null);
  const [sharedOAuthConnectionID, setSharedOAuthConnectionID] = useState(
    plugin.sharedOAuthConnectionID || null,
  );
  const [error, setError] = useState(null);
  const [pluginFunctionID, setPluginFunctionID] = useState(null);
  const [pluginJSON, setPluginJSON] = useState(
    plugin ? JSON.stringify(plugin, null, 2) : "",
  );
  const { links } = useChatRuntimeContext().serverHostConfig || {};
  const runTestHttpAction = async (httpActionToTest, testVariables = {}) => {
    let parsedVariables;
    try {
      parsedVariables = json && JSON.parse(json);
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
  const getPluginFunctions2 = useMemo(
    () =>
      getPluginFunctions({
        ...plugin,
        pluginFunctions: pluginFunctions2,
      }),
    [pluginFunctions2, plugin],
  );
  const buildPlugin = useCallback(() => {
    let id;
    let title;
    let iconURL;
    let overviewMarkdown;
    let userSettings;
    let authenticationType;
    let oauthConfig2;
    let dynamicContextEndpoints2;
    let permissions2;
    let sharedOAuthConnectionID2;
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
          oauthConfig: oauthConfig2,
          dynamicContextEndpoints: dynamicContextEndpoints2,
          permissions: permissions2,
          sharedOAuthConnectionID: sharedOAuthConnectionID2,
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
      iconURL = src;
      overviewMarkdown = overviewMarkdown2;
      dynamicContextEndpoints2 = dynamicContextEndpoints;
      permissions2 = permissions;
      authenticationType = authenticationType2;
      oauthConfig2 = oauthConfig;
      sharedOAuthConnectionID2 = sharedOAuthConnectionID;
      pluginFunctions = getPluginFunctions2;
      id = plugin.id || plugin.uuid;
      if (
        !(
          plugin.id ||
          pluginFunctions2?.length !== 1 ||
          pluginFunctions2[0].id !== "LEGACY_DEFAULT_FUNCTION"
        )
      ) {
        id = pluginFunctions2[0].openaiSpec?.name || plugin.uuid;
      }
      try {
        if (json?.trim()) {
          userSettings = JSON.parse(json);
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
        .some(
          (item) =>
            !item.match(PluginImportAndValidation.PLUGIN_VARIABLES_REGEX),
        )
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
      oauthConfig: oauthConfig2,
      sharedOAuthConnectionID: sharedOAuthConnectionID2,
      dynamicContextEndpoints: dynamicContextEndpoints2,
      permissions: permissions2,
      syncedAt: null,
    };
  }, [
    tabID,
    pluginTitle,
    src,
    overviewMarkdown2,
    json,
    dynamicContextEndpoints,
    permissions,
    authenticationType2,
    oauthConfig,
    sharedOAuthConnectionID,
    plugin,
    pluginJSON,
    pluginFunctions2,
    getPluginFunctions2,
    _,
  ]);
  const handleClick = () => {
    setError("");
    try {
      const callbackResult = buildPlugin();
      onSaved(callbackResult);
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
    ...PluginImportAndValidation.parsedVariablesFromSpec(null, json),
    ...extraHTTPActionVariables,
    ...(authenticationType2 === "AUTH_TYPE_OAUTH"
      ? ["OAUTH_PLUGIN_ACCESS_TOKEN"]
      : []),
  ];
  const draftPlugin = useMemo(() => {
    try {
      return buildPlugin();
    } catch (error) {
      return null;
    }
  }, [buildPlugin]);
  const hasUnsavedChanges = useMemo(
    () => plugin2 && stableStringify(draftPlugin) !== stableStringify(plugin2),
    [draftPlugin, plugin2],
  );
  const handleClick2 = () => {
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
    setPlugin(plugin);
    setState(uuidv4());
  };
  return (
    <Stack space="6" px="0.5">
      <WrappingRow align="center" justify="between" gap="3">
        <WrappingRow
          align="center"
          gapX="1.5"
          gapY="1"
          textSize="sm"
          tone="body"
        >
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
        </WrappingRow>
        {isAdmin ? (
          <WrappingRow align="center" gap="2">
            {error ? <ErrorNotice>{error}</ErrorNotice> : null}
            <WrappingRow align="center" gap="2">
              {plugin.system ? (
                <span className={WARNING_NOTICE_CLASS}>
                  <Trans
                    id="XmhWD2" /* This is a built-in system plugin, you can view the details but cannot edit or delete it. */
                  />
                </span>
              ) : (
                <>
                  <ThemedButton
                    data-element-id="plugins-editor-header-cancel-button"
                    theme="light-slate"
                    onClick={onCanceled}
                  >
                    <CloseIcon className="w-4 h-4" />
                    <span>
                      <Trans id="dEgA5A" /* Cancel */ />
                    </span>
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="plugins-editor-header-save-button"
                    onClick={handleClick}
                    type="submit"
                    disabled={loading || readOnly}
                  >
                    {loading ? (
                      <LoadingSpinner className="w-4 h-4" />
                    ) : plugin.id ? null : (
                      <PlusIcon className="w-4 h-4" />
                    )}
                    <span>
                      {isAdmin === "create"
                        ? _({
                            id: "tZF1VG" /* Add plugin */,
                          })
                        : _({
                            id: "cGD2Qu" /* Update plugin */,
                          })}
                    </span>
                  </ThemedButton>
                </>
              )}
            </WrappingRow>
          </WrappingRow>
        ) : (
          <>
            <WrappingRow align="center" gap="2">
              {isSystemPlugin && !plugin.internalPlugin ? (
                <ConfirmationButton
                  data-element-id="plugins-editor-duplicate-button"
                  onConfirmed={onDuplicated}
                  confirmText={() => (
                    <ThemedButton
                      data-element-id="plugins-editor-duplicate-confirm-button"
                      as="span"
                      theme="light-slate"
                    >
                      <OverlappingSquaresIcon className="w-4 h-4" />
                      <span>
                        <Trans id="Aqw8Kb" /* Sure? */ />
                      </span>
                    </ThemedButton>
                  )}
                >
                  <ThemedButton
                    data-element-id="plugins-editor-duplicate-initial-button"
                    as="span"
                    theme="light-slate"
                  >
                    <OverlappingSquaresIcon className="w-4 h-4" />
                    <span>
                      <Trans id="euc6Ns" /* Duplicate */ />
                    </span>
                  </ThemedButton>
                </ConfirmationButton>
              ) : null}
              <ThemedButton
                data-element-id="plugins-editor-cancel-button"
                theme="light-slate"
                onClick={onCanceled}
              >
                <CloseIcon className="w-4 h-4" />
                <span>
                  <Trans id="dEgA5A" /* Cancel */ />
                </span>
              </ThemedButton>
              {isSystemPlugin ? null : (
                <ThemedButton
                  data-element-id="plugins-editor-save-button"
                  onClick={handleClick}
                >
                  <CheckIcon className="w-4 h-4" />
                  <span>
                    <Trans id="tfDRzk" /* Save */ />
                  </span>
                </ThemedButton>
              )}
            </WrappingRow>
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
          setText={setTabID}
          loading={loading}
          readOnly={readOnly}
          _={_}
          pluginTitle={pluginTitle}
          setState={setPluginTitle}
          src={src}
          handleUploaded={setSrc}
          overviewMarkdown={overviewMarkdown2}
          setState2={setOverviewMarkdown2}
          json={json}
          links={links}
          setState3={setJson}
          mapped={mapped}
          authenticationType={authenticationType2}
          setState4={setAuthenticationType2}
          oauthConfig={oauthConfig}
          setOauthConfig={setOauthConfig}
          setSharedOAuthConnectionID={setSharedOAuthConnectionID}
          sharedOAuthConnectionID={sharedOAuthConnectionID}
          sharedOAuthConnections={sharedOAuthConnections}
          isAdmin={isAdmin}
          showTypingMindCustomAds={showTypingMindCustomAds}
          permissions={permissions}
          setPermissions={setPermissions}
          dynamicContextEndpoints={dynamicContextEndpoints}
          setDynamicContextEndpoints={setDynamicContextEndpoints}
          additionalVariables={additionalVariables}
          getPluginFunctions={getPluginFunctions2}
          runTestHttpAction={runTestHttpAction}
          pluginFunctionID={pluginFunctionID}
          pluginFunctions={pluginFunctions2}
          setState5={setPluginFunctions2}
          setState6={setPluginFunctionID}
          pluginJSON={pluginJSON}
          setState7={setPluginJSON}
          error={error}
          setError={setError}
          extraHTTPActionVariables={extraHTTPActionVariables}
        />
        <Stack fullWidth className="min-h-[calc(100vh-50px)]" pb="2">
          <Column fullHeight gap="4">
            <Box tone="strong" textSize="base" weight="semibold">
              <Trans id="A7RLct" /* Test & preview */ />
            </Box>
            {plugin2 ? (
              <Stack
                position="relative"
                grow
                className="min-h-[calc(100vh-50px)]"
              >
                {hasUnsavedChanges ? (
                  <WrappingRow
                    position="absolute"
                    layer="10"
                    edges="all"
                    align="center"
                    justify="center"
                    gap="3"
                    rounded="xl"
                    extraClassName="bg-white/60 dark:bg-black/60 backdrop-blur-sm"
                    textSize="sm"
                  >
                    <Text tone="amber" weight="semibold">
                      <Trans id="ZSVW8C" /* Preview outdated */ />
                    </Text>
                    <ThemedButton
                      data-element-id="plugins-editor-refresh-preview-button"
                      theme="light-slate"
                      onClick={handleClick2}
                    >
                      <RefreshIcon className="w-4 h-4" />
                      <span>
                        <Trans id="HpK_8d" /* Reload */ />
                      </span>
                    </ThemedButton>
                  </WrappingRow>
                ) : null}
                <PluginsPreviewSettingsButton plugin={plugin2} key={state} />
              </Stack>
            ) : (
              <Stack
                grow
                className="min-h-[calc(100vh-50px)]"
                layout="column"
                align="center"
                justify="center"
                gap="3"
                rounded="xl"
                extraClassName="bg-slate-100 dark:bg-white/10"
                padding="6"
              >
                <ThemedButton
                  data-element-id="plugins-editor-show-preview-button"
                  theme="slate"
                  onClick={handleClick2}
                >
                  <Trans id="Ytze2W" /* Show plugin preview */ />
                </ThemedButton>
              </Stack>
            )}
          </Column>
        </Stack>
      </ResponsiveGrid>
    </Stack>
  );
}
