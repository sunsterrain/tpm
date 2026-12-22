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
  INLINE_LINK_CLASS,
  ERROR_NOTICE_CLASS,
  WARNING_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { validateUserSettings, joinClassNames } from "../ChatUtilities.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { runHTTPAction } from "../ModelResponse.jsx";
import PluginImportAndValidation from "../plugins/PluginImportAndValidation.jsx";
import { resolveVariableDefaults } from "../Toolbox.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
import * as ReactJsxRuntime from "react/jsx-runtime";
import "./ParserOverridingErrorMessageView.jsx";
import "./PluginsOauthDocsLinkView.jsx";
import "./PluginFunctions.jsx";
import "./PluginsJsonDocsLinkView.jsx";
import { PluginsPreviewSettingsButtonView } from "./PluginsPreviewSettingsButtonView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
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
  let { i18n, _: _ } = useLingui(),
    mapped = authTypeOptions.map(({ labelMsg, ...rest }) => ({
      ...rest,
      label: labelMsg ? i18n._(labelMsg) : rest.label,
    })),
    [plugin2, setPlugin2] = React.useState(null),
    [state, setState] = React.useState(null),
    items = [
      {
        id: "manually",
        label: _({
          id: "a9Ogao",
        }),
      },
      {
        id: "json",
        label: _({
          id: "legu7S",
        }),
      },
    ],
    [text, setText] = React.useState("manually"),
    [state2, setState2] = React.useState(plugin.pluginFunctions || []),
    [permissions, setPermissions] = React.useState(plugin.permissions || []),
    [state3, setState3] = React.useState(plugin.title),
    [state4, setState4] = React.useState(plugin.iconURL),
    [state5, setState5] = React.useState(plugin.overviewMarkdown),
    [state6, setState6] = React.useState(
      plugin.userSettings ? JSON.stringify(plugin.userSettings, null, 2) : null,
    ),
    [dynamicContextEndpoints, setDynamicContextEndpoints] = React.useState(
      plugin.dynamicContextEndpoints || [],
    ),
    [state7, setState7] = React.useState(
      plugin.authenticationType || "AUTH_TYPE_NONE",
    ),
    [oauthConfig, setOauthConfig] = React.useState(plugin.oauthConfig || null),
    [sharedOAuthConnectionID, setSharedOAuthConnectionID] = React.useState(
      plugin.sharedOAuthConnectionID || null,
    ),
    [error, setError] = React.useState(null),
    [state8, setState8] = React.useState(null),
    [state9, setState9] = React.useState(
      plugin ? JSON.stringify(plugin, null, 2) : "",
    ),
    { links } = useChatRuntimeContext().serverHostConfig || {},
    helper = async (value, value2 = {}) => {
      let value3;
      try {
        value3 = state6 && JSON.parse(state6);
      } catch (error2) {
        throw Error(
          _({
            id: "D3udar",
          }),
        );
      }
      let options = {
        ...resolveVariableDefaults({}, value3 || []),
        ...value2,
      };
      return ((0, PluginImportAndValidation.validateHTTPAction)(value),
      httpActionTestFunction)
        ? await httpActionTestFunction(value, options)
        : await runHTTPAction(value, options);
    },
    value4 = React.useMemo(
      () =>
        getPluginFunctions({
          ...plugin,
          pluginFunctions: state2,
        }),
      [state2, plugin],
    ),
    callback = React.useCallback(() => {
      let id,
        title,
        iconURL,
        overviewMarkdown,
        userSettings,
        authenticationType,
        value,
        value2,
        value3,
        value5,
        pluginFunctions,
        value6;
      if (text === "json")
        try {
          let parsed = JSON.parse(state9);
          ({
            id: id,
            title,
            iconURL,
            overviewMarkdown,
            userSettings,
            authenticationType = "AUTH_TYPE_NONE",
            oauthConfig: value,
            dynamicContextEndpoints: value2,
            permissions: value3,
            sharedOAuthConnectionID: value5,
            pluginFunctions,
            ...value6
          } = parsed);
          (pluginFunctions && Array.isArray(pluginFunctions)) ||
            (pluginFunctions = [
              {
                id: "LEGACY_DEFAULT_FUNCTION",
                name: value6.openaiSpec?.name || "Function",
                openaiSpec: value6.openaiSpec,
                code: value6.code,
                networkAccess: value6.networkAccess,
                implementationType: value6.implementationType,
                httpAction: value6.httpAction,
                outputType: value6.outputType,
                mcpDetails: value6.mcpDetails,
              },
            ]);
        } catch (error2) {
          console.error(error2);
          throw new PluginValidationError(
            _({
              id: "w-QKui",
            }),
          );
        }
      else {
        title = state3;
        iconURL = state4;
        overviewMarkdown = state5;
        value2 = dynamicContextEndpoints;
        value3 = permissions;
        authenticationType = state7;
        value = oauthConfig;
        value5 = sharedOAuthConnectionID;
        pluginFunctions = value4;
        id = plugin.id || plugin.uuid;
        plugin.id ||
          state2?.length !== 1 ||
          state2[0].id !== "LEGACY_DEFAULT_FUNCTION" ||
          (id = state2[0].openaiSpec?.name || plugin.uuid);
        try {
          if (state6?.trim()) {
            userSettings = JSON.parse(state6);
            validateUserSettings(userSettings);
          }
        } catch (error2) {
          console.error(error2);
          throw new PluginValidationError(
            _({
              id: "Tri-cM",
            }),
          );
        }
      }
      if (!title)
        throw new PluginValidationError(
          _({
            id: "4od74D",
          }),
        );
      if (
        (0, PluginImportAndValidation.parsedVariablesFromSpec)({}, userSettings)
          .map((item) => `{${item}}`)
          .some(
            (item) =>
              !item.match(PluginImportAndValidation.PLUGIN_VARIABLES_REGEX),
          )
      )
        throw new PluginValidationError(
          _({
            id: "0PQOqS",
          }),
        );
      if (userSettings)
        try {
          validateUserSettings(userSettings);
        } catch (error2) {
          throw new PluginValidationError(error2.message);
        }
      return {
        ...plugin,
        ...value6,
        implementationType: undefined,
        openaiSpec: undefined,
        code: undefined,
        networkAccess: undefined,
        httpAction: undefined,
        mcpDetails: undefined,
        outputType: undefined,
        uuid: plugin.uuid,
        id: id,
        title,
        iconURL,
        overviewMarkdown,
        userSettings: userSettings || null,
        authenticationType,
        pluginFunctions,
        oauthConfig: value,
        sharedOAuthConnectionID: value5,
        dynamicContextEndpoints: value2,
        permissions: value3,
        syncedAt: null,
      };
    }, [
      text,
      state3,
      state4,
      state5,
      state6,
      dynamicContextEndpoints,
      permissions,
      state7,
      oauthConfig,
      sharedOAuthConnectionID,
      plugin,
      state9,
      state2,
      value4,
      _,
    ]),
    handleClick = () => {
      setError("");
      try {
        let callbackResult = callback();
        onSaved(callbackResult);
      } catch (error2) {
        if (error2 instanceof PluginValidationError)
          return void setError(
            handleI18nMessage({
              i18n,
              message: error2.message,
            }),
          );
        throw error2;
      }
    },
    items2 = [
      ...(0, PluginImportAndValidation.parsedVariablesFromSpec)(null, state6),
      ...extraHTTPActionVariables,
      ...(state7 === "AUTH_TYPE_OAUTH" ? ["OAUTH_PLUGIN_ACCESS_TOKEN"] : []),
    ],
    value7 = React.useMemo(() => {
      try {
        return callback();
      } catch (error2) {
        return null;
      }
    }, [callback]),
    value8 = React.useMemo(
      () =>
        plugin2 &&
        (0, FastJsonStableStringify.default)(value7) !==
          (0, FastJsonStableStringify.default)(plugin2),
      [value7, plugin2],
    ),
    handleClick2 = () => {
      let plugin22;
      try {
        plugin22 = callback();
      } catch (error2) {
        if (error2 instanceof PluginValidationError)
          return void toast.error(
            _({
              id: "rlmIaD",
              values: {
                0: handleI18nMessage({
                  i18n,
                  message: error2.message,
                }),
              },
            }),
          );
        throw error2;
      }
      setPlugin2(plugin22);
      setState(uuidv4());
    };
  return (
    <Stack space="6" px="0.5">
      <Stack layout="wrap" align="center" justify="between" gap="3">
        <Stack
          layout="wrap"
          align="center"
          gapX="1.5"
          gapY="1"
          textSize="sm"
          className="text-slate-600 dark:text-slate-400"
        >
          <OpenBookIcon className="w-4 h-4 shrink-0" />
          <span>
            <Trans id="KwhrYp" />
          </span>
          <a
            data-element-id="plugins-editor-docs-link"
            className={INLINE_LINK_CLASS}
            href={links?.pluginsDocs || "/plugins-docs"}
            target="_blank"
            rel="noreferrer"
          >
            <Trans id="MWCRtg" />
          </a>
        </Stack>
        {isAdmin ? (
          <Stack layout="wrap" align="center" gap="2">
            {error ? <div className={ERROR_NOTICE_CLASS}>{error}</div> : null}
            <Stack layout="wrap" align="center" gap="2">
              {plugin.system ? (
                <span className={WARNING_NOTICE_CLASS}>
                  <Trans id="XmhWD2" />
                </span>
              ) : (
                <ReactJsxRuntime.Fragment>
                  <ThemedButton
                    data-element-id="plugins-editor-header-cancel-button"
                    theme="light-slate"
                    onClick={onCanceled}
                  >
                    <CloseIcon className="w-4 h-4" />
                    <span>
                      <Trans id="dEgA5A" />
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
                            id: "tZF1VG",
                          })
                        : _({
                            id: "cGD2Qu",
                          })}
                    </span>
                  </ThemedButton>
                </ReactJsxRuntime.Fragment>
              )}
            </Stack>
          </Stack>
        ) : (
          <ReactJsxRuntime.Fragment>
            <Stack layout="wrap" align="center" gap="2">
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
                        <Trans id="Aqw8Kb" />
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
                      <Trans id="euc6Ns" />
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
                  <Trans id="dEgA5A" />
                </span>
              </ThemedButton>
              {isSystemPlugin ? null : (
                <ThemedButton
                  data-element-id="plugins-editor-save-button"
                  onClick={handleClick}
                >
                  <CheckIcon className="w-4 h-4" />
                  <span>
                    <Trans id="tfDRzk" />
                  </span>
                </ThemedButton>
              )}
            </Stack>
            {error ? (
              <Stack fullWidth className={joinClassNames(ERROR_NOTICE_CLASS)}>
                {error}
              </Stack>
            ) : null}
          </ReactJsxRuntime.Fragment>
        )}
      </Stack>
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
          G={items}
          q={text}
          V={setText}
          loading={loading}
          readOnly={readOnly}
          U={_}
          ex={state3}
          ep={setState3}
          eh={state4}
          eg={setState4}
          ef={state5}
          ej={setState5}
          eb={state6}
          links={links}
          ev={setState6}
          D={mapped}
          ey={state7}
          eN={setState7}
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
          ez={items2}
          eM={value4}
          eD={helper}
          eA={state8}
          Q={state2}
          X={setState2}
          eE={setState8}
          eL={state9}
          eI={setState9}
          error={error}
          setError={setError}
          extraHTTPActionVariables={extraHTTPActionVariables}
        />
        <Stack fullWidth className="min-h-[calc(100vh-50px)]" pb="2">
          <Stack layout="column" fullHeight gap="4">
            <div className="text-base font-semibold text-slate-900 dark:text-white">
              <Trans id="A7RLct" />
            </div>
            {plugin2 ? (
              <Stack
                position="relative"
                grow
                className="min-h-[calc(100vh-50px)]"
              >
                {value8 ? (
                  <Stack
                    position="absolute"
                    className="inset-0 z-10"
                    layout="wrap"
                    align="center"
                    justify="center"
                    gap="3"
                    rounded="xl"
                    extraClassName="bg-white/60 dark:bg-black/60 backdrop-blur-sm"
                    textSize="sm"
                  >
                    <span className="font-semibold text-amber-600 dark:text-amber-400">
                      <Trans id="ZSVW8C" />
                    </span>
                    <ThemedButton
                      data-element-id="plugins-editor-refresh-preview-button"
                      theme="light-slate"
                      onClick={handleClick2}
                    >
                      <RefreshIcon className="w-4 h-4" />
                      <span>
                        <Trans id="HpK_8d" />
                      </span>
                    </ThemedButton>
                  </Stack>
                ) : null}
                <PluginsPreviewSettingsButtonView
                  plugin={plugin2}
                  key={state}
                />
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
                  <Trans id="Ytze2W" />
                </ThemedButton>
              </Stack>
            )}
          </Stack>
        </Stack>
      </ResponsiveGrid>
    </Stack>
  );
}
