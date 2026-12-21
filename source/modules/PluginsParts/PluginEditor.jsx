import { CheckIcon } from "../icons/CheckIcon.jsx";
import { OverlappingSquaresIcon } from "../icons/OverlappingSquaresIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { OpenBookIcon } from "../icons/OpenBookIcon.jsx";
import { renderPluginsEditorModeTab } from "./PluginEditorViews/PluginsEditorModeTab.jsx";
import { LinguiReact, ec, ChatRuntimeContextApi, ToolboxSection5, PluginImportAndValidationApi, ModelResponseSection8, ChatStorageSection1, eu, ChatUtilitiesApi, ApiErrorTranslationsApi, ReactHotToast, UuidUtilitiesApi, OpenBookIconApi, AccountFormStylesApi, ThemedButtonApi, CloseIconApi, LoadingSpinnerApi, ChatStorageSection13, ConfirmationButtonApi, OverlappingSquaresIconApi, CheckIconApi, TabBarApi, ChevronRightIconApi, StyledTextInputApi, PluginIconApi, ImageUploaderApi, StyledTextareaApi, ThemedBadgeApi, PrefixedSelectApi, PluginsPermissionCheckboxView, DynamicContextEndpointEditorApi, ChatStorageSection12 } from "../Plugins.jsx";
import * as React from "react";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ParserOverridingErrorMessageView } from "./ParserOverridingErrorMessageView.jsx";
import { PluginsOauthDocsLinkView } from "./PluginsOauthDocsLinkView.jsx";
import { PluginFunctions } from "./PluginFunctions.jsx";
import { PluginsJsonDocsLinkView } from "./PluginsJsonDocsLinkView.jsx";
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
  sharedOAuthConnections
}) {
  let {
      i18n,
      _: U
    } = (0, LinguiReact.z)(),
    D = ec.map(({
      labelMsg,
      ...t
    }) => ({
      ...t,
      label: labelMsg ? i18n._(labelMsg) : t.label
    })),
    [plugin2, setPlugin2] = (0, React.useState)(null),
    [z, H] = (0, React.useState)(null),
    G = [{
      id: "manually",
      label: U({
        id: "a9Ogao"
      })
    }, {
      id: "json",
      label: U({
        id: "legu7S"
      })
    }],
    [q, V] = (0, React.useState)("manually"),
    [Q, X] = (0, React.useState)(plugin.pluginFunctions || []),
    [permissions, setPermissions] = (0, React.useState)(plugin.permissions || []),
    [ex, ep] = (0, React.useState)(plugin.title),
    [eh, eg] = (0, React.useState)(plugin.iconURL),
    [ef, ej] = (0, React.useState)(plugin.overviewMarkdown),
    [eb, ev] = (0, React.useState)(plugin.userSettings ? JSON.stringify(plugin.userSettings, null, 2) : null),
    [dynamicContextEndpoints, setDynamicContextEndpoints] = (0, React.useState)(plugin.dynamicContextEndpoints || []),
    [ey, eN] = (0, React.useState)(plugin.authenticationType || "AUTH_TYPE_NONE"),
    [oauthConfig, setOauthConfig] = (0, React.useState)(plugin.oauthConfig || null),
    [sharedOAuthConnectionID, setSharedOAuthConnectionID] = (0, React.useState)(plugin.sharedOAuthConnectionID || null),
    [error, setError] = (0, React.useState)(null),
    [eA, eE] = (0, React.useState)(null),
    [eL, eI] = (0, React.useState)(plugin ? JSON.stringify(plugin, null, 2) : ""),
    {
      links
    } = (0, ChatRuntimeContextApi.s)().serverHostConfig || {},
    eD = async (e, t = {}) => {
      let s;
      try {
        s = eb && JSON.parse(eb);
      } catch (e) {
        throw Error(U({
          id: "D3udar"
        }));
      }
      let a = {
        ...(0, ToolboxSection5.M)({}, s || []),
        ...t
      };
      return ((0, PluginImportAndValidationApi.validateHTTPAction)(e), httpActionTestFunction) ? await httpActionTestFunction(e, a) : await (0, ModelResponseSection8.f)(e, a);
    },
    eM = (0, React.useMemo)(() => (0, ChatStorageSection1.f)({
      ...plugin,
      pluginFunctions: Q
    }), [Q, plugin]),
    eR = (0, React.useCallback)(() => {
      let t, title, iconURL, overviewMarkdown, userSettings, authenticationType, r, d, o, c, pluginFunctions, m;
      if ("json" === q) try {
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
        } = e), pluginFunctions && Array.isArray(pluginFunctions) || (pluginFunctions = [{
          id: "LEGACY_DEFAULT_FUNCTION",
          name: m.openaiSpec?.name || "Function",
          openaiSpec: m.openaiSpec,
          code: m.code,
          networkAccess: m.networkAccess,
          implementationType: m.implementationType,
          httpAction: m.httpAction,
          outputType: m.outputType,
          mcpDetails: m.mcpDetails
        }]);
      } catch (e) {
        throw console.error(e), new eu(U({
          id: "w-QKui"
        }));
      } else {
        title = ex, iconURL = eh, overviewMarkdown = ef, d = dynamicContextEndpoints, o = permissions, authenticationType = ey, r = oauthConfig, c = sharedOAuthConnectionID, pluginFunctions = eM, t = plugin.id || plugin.uuid, plugin.id || Q?.length !== 1 || "LEGACY_DEFAULT_FUNCTION" !== Q[0].id || (t = Q[0].openaiSpec?.name || plugin.uuid);
        try {
          eb?.trim() && (userSettings = JSON.parse(eb), (0, ChatUtilitiesApi.eN)(userSettings));
        } catch (e) {
          throw console.error(e), new eu(U({
            id: "Tri-cM"
          }));
        }
      }
      if (!title) throw new eu(U({
        id: "4od74D"
      }));
      if ((0, PluginImportAndValidationApi.parsedVariablesFromSpec)({}, userSettings).map(e => `{${e}}`).some(e => !e.match(PluginImportAndValidationApi.PLUGIN_VARIABLES_REGEX))) throw new eu(U({
        id: "0PQOqS"
      }));
      if (userSettings) try {
        (0, ChatUtilitiesApi.eN)(userSettings);
      } catch (e) {
        throw new eu(e.message);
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
        syncedAt: null
      };
    }, [q, ex, eh, ef, eb, dynamicContextEndpoints, permissions, ey, oauthConfig, sharedOAuthConnectionID, plugin, eL, Q, eM, U]),
    eF = () => {
      setError("");
      try {
        let e = eR();
        onSaved(e);
      } catch (e) {
        if (e instanceof eu) return void setError((0, ApiErrorTranslationsApi.f)({
          i18n,
          message: e.message
        }));
        throw e;
      }
    },
    ez = [...(0, PluginImportAndValidationApi.parsedVariablesFromSpec)(null, eb), ...extraHTTPActionVariables, ...("AUTH_TYPE_OAUTH" === ey ? ["OAUTH_PLUGIN_ACCESS_TOKEN"] : [])],
    eY = (0, React.useMemo)(() => {
      try {
        return eR();
      } catch (e) {
        return null;
      }
    }, [eR]),
    eH = (0, React.useMemo)(() => plugin2 && (0, FastJsonStableStringify.default)(eY) !== (0, FastJsonStableStringify.default)(plugin2), [eY, plugin2]),
    eK = () => {
      let e;
      try {
        e = eR();
      } catch (e) {
        if (e instanceof eu) return void ReactHotToast.c.error(U({
          id: "rlmIaD",
          values: {
            0: (0, ApiErrorTranslationsApi.f)({
              i18n,
              message: e.message
            })
          }
        }));
        throw e;
      }
      setPlugin2(e), H((0, UuidUtilitiesApi.f)());
    };
  return <div className={"space-y-6 px-0.5"}>
      {[<div className={"flex flex-wrap items-center justify-between gap-3"}>
          {[<div className={"flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-slate-600 dark:text-slate-400"}>
              {[<OpenBookIcon className={"w-4 h-4 shrink-0"} />, <span>{<LinguiReact.O id={"KwhrYp"} />}</span>, <a data-element-id={"plugins-editor-docs-link"} className={AccountFormStylesApi.Y} href={links?.pluginsDocs || "/plugins-docs"} target={"_blank"} rel={"noreferrer"}>
                  {<LinguiReact.O id={"MWCRtg"} />}
                </a>]}
            </div>, isAdmin ? <div className={"flex flex-wrap items-center gap-2"}>
                {[error ? <div className={AccountFormStylesApi.w}>{error}</div> : null, <div className={"flex flex-wrap items-center gap-2"}>
                    {plugin.system ? <span className={AccountFormStylesApi.E}>{<LinguiReact.O id={"XmhWD2"} />}</span> : <ReactJsxRuntime.Fragment>
                        {[<ThemedButton data-element-id={"plugins-editor-header-cancel-button"} theme={"light-slate"} onClick={onCanceled}>
                            {[<CloseIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"dEgA5A"} />}</span>]}
                          </ThemedButton>, <ThemedButton data-element-id={"plugins-editor-header-save-button"} onClick={eF} type={"submit"} disabled={loading || readOnly}>
                            {[loading ? <LoadingSpinner className={"w-4 h-4"} /> : plugin.id ? null : <ChatStorageSection13.f className={"w-4 h-4"} />, <span>
                                {"create" === isAdmin ? U({
                  id: "tZF1VG"
                }) : U({
                  id: "cGD2Qu"
                })}
                              </span>]}
                          </ThemedButton>]}
                      </ReactJsxRuntime.Fragment>}
                  </div>]}
              </div> : <ReactJsxRuntime.Fragment>
                {[<div className={"flex flex-wrap items-center gap-2"}>
                    {[isSystemPlugin && !plugin.internalPlugin ? <ConfirmationButton data-element-id={"plugins-editor-duplicate-button"} onConfirmed={onDuplicated} confirmText={() => <ThemedButton data-element-id={"plugins-editor-duplicate-confirm-button"} as={"span"} theme={"light-slate"}>
                              {[<OverlappingSquaresIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"Aqw8Kb"} />}</span>]}
                            </ThemedButton>}>
                          {<ThemedButton data-element-id={"plugins-editor-duplicate-initial-button"} as={"span"} theme={"light-slate"}>
                              {[<OverlappingSquaresIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"euc6Ns"} />}</span>]}
                            </ThemedButton>}
                        </ConfirmationButton> : null, <ThemedButton data-element-id={"plugins-editor-cancel-button"} theme={"light-slate"} onClick={onCanceled}>
                        {[<CloseIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"dEgA5A"} />}</span>]}
                      </ThemedButton>, isSystemPlugin ? null : <ThemedButton data-element-id={"plugins-editor-save-button"} onClick={eF}>
                          {[<CheckIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"tfDRzk"} />}</span>]}
                        </ThemedButton>]}
                  </div>, error ? <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.w, "w-full")}>{error}</div> : null]}
              </ReactJsxRuntime.Fragment>]}
        </div>, <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"}>
          {[renderPluginsEditorModeTab({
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
        extraHTTPActionVariables
      }), <div className={"w-full min-h-[calc(100vh-50px)] pb-2"}>
              {<div className={"flex flex-col h-full gap-4"}>
                  {[<div className={"text-base font-semibold text-slate-900 dark:text-white"}>
                      {<LinguiReact.O id={"A7RLct"} />}
                    </div>, plugin2 ? <div className={"relative flex-1 min-h-[calc(100vh-50px)]"}>
                        {[eH ? <div className={"absolute inset-0 z-10 flex flex-wrap items-center justify-center gap-3 rounded-xl bg-white/60 dark:bg-black/60 backdrop-blur-sm text-sm"}>
                              {[<span className={"font-semibold text-amber-600 dark:text-amber-400"}>
                                  {<LinguiReact.O id={"ZSVW8C"} />}
                                </span>, <ThemedButton data-element-id={"plugins-editor-refresh-preview-button"} theme={"light-slate"} onClick={eK}>
                                  {[<ChatStorageSection12.f className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"HpK_8d"} />}</span>]}
                                </ThemedButton>]}
                            </div> : null, <PluginsPreviewSettingsButtonView plugin={plugin2} key={z} />]}
                      </div> : <div className={"flex-1 min-h-[calc(100vh-50px)] flex flex-col items-center justify-center gap-3 rounded-xl bg-slate-100 dark:bg-white/10 p-6"}>
                        {<ThemedButton data-element-id={"plugins-editor-show-preview-button"} theme={"slate"} onClick={eK}>
                            {<LinguiReact.O id={"Ytze2W"} />}
                          </ThemedButton>}
                      </div>]}
                </div>}
            </div>]}
        </div>]}
    </div>;
}
