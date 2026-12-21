import { CheckIcon } from "../icons/CheckIcon.jsx";
import { OverlappingSquaresIcon } from "../icons/OverlappingSquaresIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { OpenBookIcon } from "../icons/OpenBookIcon.jsx";
import { renderPluginsEditorModeTab } from "./PluginEditorViews/PluginsEditorModeTab.jsx";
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
  let { i18n, _: U } = useLingui(),
    D = authTypeOptions.map(({ labelMsg, ...t }) => ({
      ...t,
      label: labelMsg ? i18n._(labelMsg) : t.label,
    })),
    [plugin2, setPlugin2] = React.useState(null),
    [z, H] = React.useState(null),
    G = [
      {
        id: "manually",
        label: U({
          id: "a9Ogao",
        }),
      },
      {
        id: "json",
        label: U({
          id: "legu7S",
        }),
      },
    ],
    [q, V] = React.useState("manually"),
    [Q, X] = React.useState(plugin.pluginFunctions || []),
    [permissions, setPermissions] = React.useState(plugin.permissions || []),
    [ex, ep] = React.useState(plugin.title),
    [eh, eg] = React.useState(plugin.iconURL),
    [ef, ej] = React.useState(plugin.overviewMarkdown),
    [eb, ev] = React.useState(
      plugin.userSettings ? JSON.stringify(plugin.userSettings, null, 2) : null,
    ),
    [dynamicContextEndpoints, setDynamicContextEndpoints] = React.useState(
      plugin.dynamicContextEndpoints || [],
    ),
    [ey, eN] = React.useState(plugin.authenticationType || "AUTH_TYPE_NONE"),
    [oauthConfig, setOauthConfig] = React.useState(plugin.oauthConfig || null),
    [sharedOAuthConnectionID, setSharedOAuthConnectionID] = React.useState(
      plugin.sharedOAuthConnectionID || null,
    ),
    [error, setError] = React.useState(null),
    [eA, eE] = React.useState(null),
    [eL, eI] = React.useState(plugin ? JSON.stringify(plugin, null, 2) : ""),
    { links } = useChatRuntimeContext().serverHostConfig || {},
    eD = async (e, t = {}) => {
      let s;
      try {
        s = eb && JSON.parse(eb);
      } catch (e) {
        throw Error(
          U({
            id: "D3udar",
          }),
        );
      }
      let a = {
        ...resolveVariableDefaults({}, s || []),
        ...t,
      };
      return ((0, PluginImportAndValidation.validateHTTPAction)(e),
      httpActionTestFunction)
        ? await httpActionTestFunction(e, a)
        : await runHTTPAction(e, a);
    },
    eM = React.useMemo(
      () =>
        getPluginFunctions({
          ...plugin,
          pluginFunctions: Q,
        }),
      [Q, plugin],
    ),
    eR = React.useCallback(() => {
      let t,
        title,
        iconURL,
        overviewMarkdown,
        userSettings,
        authenticationType,
        r,
        d,
        o,
        c,
        pluginFunctions,
        m;
      if ("json" === q)
        try {
          let e = JSON.parse(eL);
          ({
            id: t,
            title,
            iconURL,
            overviewMarkdown,
            userSettings,
            authenticationType = "AUTH_TYPE_NONE",
            oauthConfig: r,
            dynamicContextEndpoints: d,
            permissions: o,
            sharedOAuthConnectionID: c,
            pluginFunctions,
            ...m
          } = e);
          (pluginFunctions && Array.isArray(pluginFunctions)) ||
            (pluginFunctions = [
              {
                id: "LEGACY_DEFAULT_FUNCTION",
                name: m.openaiSpec?.name || "Function",
                openaiSpec: m.openaiSpec,
                code: m.code,
                networkAccess: m.networkAccess,
                implementationType: m.implementationType,
                httpAction: m.httpAction,
                outputType: m.outputType,
                mcpDetails: m.mcpDetails,
              },
            ]);
        } catch (e) {
          console.error(e);
          throw new PluginValidationError(
            U({
              id: "w-QKui",
            }),
          );
        }
      else {
        title = ex;
        iconURL = eh;
        overviewMarkdown = ef;
        d = dynamicContextEndpoints;
        o = permissions;
        authenticationType = ey;
        r = oauthConfig;
        c = sharedOAuthConnectionID;
        pluginFunctions = eM;
        t = plugin.id || plugin.uuid;
        plugin.id ||
          Q?.length !== 1 ||
          "LEGACY_DEFAULT_FUNCTION" !== Q[0].id ||
          (t = Q[0].openaiSpec?.name || plugin.uuid);
        try {
          if (eb?.trim()) {
            userSettings = JSON.parse(eb);
            validateUserSettings(userSettings);
          }
        } catch (e) {
          console.error(e);
          throw new PluginValidationError(
            U({
              id: "Tri-cM",
            }),
          );
        }
      }
      if (!title)
        throw new PluginValidationError(
          U({
            id: "4od74D",
          }),
        );
      if (
        (0, PluginImportAndValidation.parsedVariablesFromSpec)({}, userSettings)
          .map((e) => `{${e}}`)
          .some(
            (e) => !e.match(PluginImportAndValidation.PLUGIN_VARIABLES_REGEX),
          )
      )
        throw new PluginValidationError(
          U({
            id: "0PQOqS",
          }),
        );
      if (userSettings)
        try {
          validateUserSettings(userSettings);
        } catch (e) {
          throw new PluginValidationError(e.message);
        }
      return {
        ...plugin,
        ...m,
        implementationType: void 0,
        openaiSpec: void 0,
        code: void 0,
        networkAccess: void 0,
        httpAction: void 0,
        mcpDetails: void 0,
        outputType: void 0,
        uuid: plugin.uuid,
        id: t,
        title,
        iconURL,
        overviewMarkdown,
        userSettings: userSettings || null,
        authenticationType,
        pluginFunctions,
        oauthConfig: r,
        sharedOAuthConnectionID: c,
        dynamicContextEndpoints: d,
        permissions: o,
        syncedAt: null,
      };
    }, [
      q,
      ex,
      eh,
      ef,
      eb,
      dynamicContextEndpoints,
      permissions,
      ey,
      oauthConfig,
      sharedOAuthConnectionID,
      plugin,
      eL,
      Q,
      eM,
      U,
    ]),
    eF = () => {
      setError("");
      try {
        let e = eR();
        onSaved(e);
      } catch (e) {
        if (e instanceof PluginValidationError)
          return void setError(
            handleI18nMessage({
              i18n,
              message: e.message,
            }),
          );
        throw e;
      }
    },
    ez = [
      ...(0, PluginImportAndValidation.parsedVariablesFromSpec)(null, eb),
      ...extraHTTPActionVariables,
      ...("AUTH_TYPE_OAUTH" === ey ? ["OAUTH_PLUGIN_ACCESS_TOKEN"] : []),
    ],
    eY = React.useMemo(() => {
      try {
        return eR();
      } catch (e) {
        return null;
      }
    }, [eR]),
    eH = React.useMemo(
      () =>
        plugin2 &&
        (0, FastJsonStableStringify.default)(eY) !==
          (0, FastJsonStableStringify.default)(plugin2),
      [eY, plugin2],
    ),
    eK = () => {
      let e;
      try {
        e = eR();
      } catch (e) {
        if (e instanceof PluginValidationError)
          return void toast.error(
            U({
              id: "rlmIaD",
              values: {
                0: handleI18nMessage({
                  i18n,
                  message: e.message,
                }),
              },
            }),
          );
        throw e;
      }
      setPlugin2(e);
      H(uuidv4());
    };
  return (
    <div className="space-y-6 px-0.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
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
        </div>
        {isAdmin ? (
          <div className="flex flex-wrap items-center gap-2">
            {error ? <div className={ERROR_NOTICE_CLASS}>{error}</div> : null}
            <div className="flex flex-wrap items-center gap-2">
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
                    onClick={eF}
                    type="submit"
                    disabled={loading || readOnly}
                  >
                    {loading ? (
                      <LoadingSpinner className="w-4 h-4" />
                    ) : plugin.id ? null : (
                      <PlusIcon className="w-4 h-4" />
                    )}
                    <span>
                      {"create" === isAdmin
                        ? U({
                            id: "tZF1VG",
                          })
                        : U({
                            id: "cGD2Qu",
                          })}
                    </span>
                  </ThemedButton>
                </ReactJsxRuntime.Fragment>
              )}
            </div>
          </div>
        ) : (
          <ReactJsxRuntime.Fragment>
            <div className="flex flex-wrap items-center gap-2">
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
                  onClick={eF}
                >
                  <CheckIcon className="w-4 h-4" />
                  <span>
                    <Trans id="tfDRzk" />
                  </span>
                </ThemedButton>
              )}
            </div>
            {error ? (
              <div className={joinClassNames(ERROR_NOTICE_CLASS, "w-full")}>
                {error}
              </div>
            ) : null}
          </ReactJsxRuntime.Fragment>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {renderPluginsEditorModeTab({
          isSystemPlugin,
          plugin,
          G,
          q,
          V,
          loading,
          readOnly,
          U,
          ex,
          ep,
          eh,
          eg,
          ef,
          ej,
          eb,
          links,
          ev,
          D,
          ey,
          eN,
          oauthConfig,
          setOauthConfig,
          setSharedOAuthConnectionID,
          sharedOAuthConnectionID,
          sharedOAuthConnections,
          isAdmin,
          showTypingMindCustomAds,
          permissions,
          setPermissions,
          dynamicContextEndpoints,
          setDynamicContextEndpoints,
          ez,
          eM,
          eD,
          eA,
          Q,
          X,
          eE,
          eL,
          eI,
          error,
          setError,
          extraHTTPActionVariables,
        })}
        <div className="w-full min-h-[calc(100vh-50px)] pb-2">
          <div className="flex flex-col h-full gap-4">
            <div className="text-base font-semibold text-slate-900 dark:text-white">
              <Trans id="A7RLct" />
            </div>
            {plugin2 ? (
              <div className="relative flex-1 min-h-[calc(100vh-50px)]">
                {eH ? (
                  <div className="absolute inset-0 z-10 flex flex-wrap items-center justify-center gap-3 rounded-xl bg-white/60 dark:bg-black/60 backdrop-blur-sm text-sm">
                    <span className="font-semibold text-amber-600 dark:text-amber-400">
                      <Trans id="ZSVW8C" />
                    </span>
                    <ThemedButton
                      data-element-id="plugins-editor-refresh-preview-button"
                      theme="light-slate"
                      onClick={eK}
                    >
                      <RefreshIcon className="w-4 h-4" />
                      <span>
                        <Trans id="HpK_8d" />
                      </span>
                    </ThemedButton>
                  </div>
                ) : null}
                <PluginsPreviewSettingsButtonView plugin={plugin2} key={z} />
              </div>
            ) : (
              <div className="flex-1 min-h-[calc(100vh-50px)] flex flex-col items-center justify-center gap-3 rounded-xl bg-slate-100 dark:bg-white/10 p-6">
                <ThemedButton
                  data-element-id="plugins-editor-show-preview-button"
                  theme="slate"
                  onClick={eK}
                >
                  <Trans id="Ytze2W" />
                </ThemedButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
