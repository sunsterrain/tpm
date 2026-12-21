import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { PrefixedSelect } from "../ui/PrefixedSelect.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ChevronUpIcon } from "../icons/ChevronUpIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { LinguiReact, z, ChatUtilitiesApi, InteractionHooksApi, PluginImportAndValidationApi, McpConnectorSettingsApi, ChevronRightIconApi, ConfirmationButtonApi, ThemedButtonApi, CloseIconApi, ReactHotToast, ApiErrorTranslationsApi, CheckIconApi, AccountFormStylesApi, ChevronUpIconApi, TrashIconApi, StyledTextInputApi, PrefixedSelectApi, UuidUtilitiesApi, StyledTextareaApi, LabeledCheckboxApi } from "../Plugins.jsx";
import * as React from "react";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { PluginsMcpConfigExampleButtonView } from "./PluginsMcpConfigExampleButtonView.jsx";
import { ParserOverridingErrorMessageView } from "./ParserOverridingErrorMessageView.jsx";
import { PluginsActionVariablesDocsLinkView } from "./PluginsActionVariablesDocsLinkView.jsx";
export function PluginFunctions({
  pluginFunction,
  onChange,
  availableVariables,
  disabled,
  links,
  runTestHttpAction,
  onDelete,
  showDeleteButton,
  defaultExpanded = false
}) {
  let {
      i18n,
      _: y
    } = (0, LinguiReact.z)(),
    N = z.map(({
      labelMsg,
      ...t
    }) => ({
      ...t,
      label: labelMsg ? i18n._(labelMsg) : t.label
    })),
    [_, A] = (0, React.useState)(!defaultExpanded),
    [H, K] = (0, React.useState)(pluginFunction.name || ""),
    [type, setType] = (0, React.useState)(pluginFunction.implementationType || "javascript"),
    [B, q] = (0, React.useState)(pluginFunction.openaiSpec ? JSON.stringify(pluginFunction.openaiSpec, null, 2) : ""),
    [V, Q] = (0, React.useState)(pluginFunction.code || ""),
    [X, W] = (0, React.useState)(pluginFunction.networkAccess),
    [httpAction, setHttpAction] = (0, React.useState)(pluginFunction.httpAction),
    [details2, setDetails2] = (0, React.useState)(pluginFunction.mcpDetails),
    [es, ea] = (0, React.useState)(pluginFunction.outputType || "respond_to_ai"),
    [el, ei] = (0, React.useState)({
      ...pluginFunction
    }),
    en = (0, React.useMemo)(() => ({
      id: pluginFunction.id,
      name: H,
      implementationType: type,
      openaiSpec: (0, ChatUtilitiesApi.tryParseJson)(B) || "",
      code: V,
      ...(void 0 === X ? {} : {
        networkAccess: X
      }),
      httpAction,
      mcpDetails: details2,
      outputType: es
    }), [pluginFunction.id, H, type, B, V, X, httpAction, details2, es]),
    er = (0, InteractionHooksApi.k)(en, 300);
  (0, React.useEffect)(() => {
    if ((0, FastJsonStableStringify.default)(er) !== (0, FastJsonStableStringify.default)(pluginFunction)) try {
      (0, PluginImportAndValidationApi.validatePluginFunction)(er), onChange(er);
    } catch (error) {
      if (!(error instanceof PluginImportAndValidationApi.PluginFunctionValidationError)) throw error;
    }
  }, [er]);
  let ed = [...availableVariables, ...(0, PluginImportAndValidationApi.parsedVariablesFromSpec)(B)],
    eo = [{
      value: "respond_to_ai",
      label: y({
        id: "as3prL"
      })
    }, {
      value: "content_blocks",
      label: y({
        id: "DK3lOI"
      })
    }, {
      value: "render_markdown",
      label: y({
        id: "1WgNFX"
      })
    }, {
      value: "render_html",
      label: y({
        id: "lt7xdv"
      })
    }, {
      value: "cards",
      label: y({
        id: "FLPgqR"
      })
    }],
    ec = (0, FastJsonStableStringify.default)(en) !== (0, FastJsonStableStringify.default)(el);
  return _ ? <button data-element-id={"plugins-function-expand-button"} data-element-key={pluginFunction.id} type={"button"} onClick={() => A(false)} className={"w-full rounded-xl border border-slate-200 dark:border-white/10 px-4 py-3 flex items-center gap-3 text-start hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors"}>
      {[<McpConnectorSettingsApi.f type={pluginFunction.implementationType} />, <span className={"min-w-0 flex-1 flex flex-col"}>
          {[<span className={"text-sm font-semibold text-slate-900 dark:text-white truncate"}>
              {pluginFunction.name}
            </span>, <span className={"text-xs text-slate-500 dark:text-slate-400"}>
              {N.find(t => t.value === pluginFunction.implementationType)?.label}
            </span>]}
        </span>, <ChevronRightIcon className={"w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400"} />]}
    </button> : <div data-element-id={"plugins-function-item"} data-element-key={pluginFunction.id} className={"rounded-xl border border-slate-200 dark:border-white/10 p-4 space-y-4"}>
      {[<div className={"flex flex-wrap items-center justify-between gap-3"}>
          {[<div className={"flex items-center gap-3 min-w-0"}>
              {[<McpConnectorSettingsApi.f type={type} />, <span className={"text-sm font-semibold text-slate-900 dark:text-white truncate"}>
                  {H || pluginFunction.name}
                </span>]}
            </div>, <div className={"flex flex-wrap items-center gap-2"}>
              {ec ? <ReactJsxRuntime.Fragment>
                  {[<ConfirmationButton data-element-id={"plugins-function-discard-button"} onConfirmed={() => {
            onChange(el), K(el.name || ""), setType(el.implementationType || "javascript"), q(el.openaiSpec ? JSON.stringify(el.openaiSpec, null, 2) : ""), Q(el.code || ""), W(el.networkAccess), setHttpAction(el.httpAction), setDetails2(el.mcpDetails), ea(el.outputType || "respond_to_ai");
          }} confirmText={() => <ThemedButton data-element-id={"plugins-function-discard-confirm-button"} className={"!text-sm"} as={"span"} theme={"light-slate"}>
                          {[<CloseIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"Aqw8Kb"} />}</span>]}
                        </ThemedButton>}>
                      {<ThemedButton data-element-id={"plugins-function-discard-initial-button"} className={"!text-sm"} as={"span"} theme={"light-slate"}>
                          {[<CloseIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"3EbjfR"} />}</span>]}
                        </ThemedButton>}
                    </ConfirmationButton>, <ThemedButton data-element-id={"plugins-function-save-button"} className={"!text-sm"} onClick={() => {
            (() => {
              try {
                (0, PluginImportAndValidationApi.validatePluginFunction)(en);
              } catch (error) {
                if (error instanceof PluginImportAndValidationApi.PluginFunctionValidationError) return void ReactHotToast.c.error((0, ApiErrorTranslationsApi.f)({
                  i18n,
                  message: error.message
                }));
                throw error;
              }
              ei({
                ...en
              }), A(true);
            })();
          }}>
                      {[<CheckIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"y3aU20"} />}</span>]}
                    </ThemedButton>]}
                </ReactJsxRuntime.Fragment> : <ReactJsxRuntime.Fragment>
                  {[<button data-element-id={"plugins-function-collapse-button"} type={"button"} onClick={() => {
            A(true);
          }} className={AccountFormStylesApi.T}>
                      {[<ChevronUpIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"H86f9p"} />}</span>]}
                    </button>, disabled || !showDeleteButton ? null : <ConfirmationButton data-element-id={"plugins-function-remove-button"} onConfirmed={() => {
            onDelete();
          }} className={AccountFormStylesApi.A} confirmText={() => <ReactJsxRuntime.Fragment>
                            {[<TrashIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"Aqw8Kb"} />}</span>]}
                          </ReactJsxRuntime.Fragment>}>
                        {[<TrashIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"t_YqKh"} />}</span>]}
                      </ConfirmationButton>]}
                </ReactJsxRuntime.Fragment>}
            </div>]}
        </div>, <div className={"space-y-4"}>
          {[<div className={"space-y-2"}>
              {[<div>
                  {[<label className={AccountFormStylesApi.P}>
                      {[<LinguiReact.O id={"AHOl4W"} />, " *"]}
                    </label>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                      {<LinguiReact.O id={"fK6jx0"} />}
                    </div>]}
                </div>, <StyledTextInput dir={"ltr"} data-element-id={"plugins-function-name-input"} disabled={disabled} placeholder={y({
          id: "YoxD8i"
        })} value={H} onChange={e => K(e.target.value)} />]}
            </div>, <div className={"space-y-2"}>
              {[<div>
                  {[<label className={AccountFormStylesApi.P}>
                      {[<LinguiReact.O id={"N4OVNn"} />, " *"]}
                    </label>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                      {<LinguiReact.O id={"LUiMR7"} />}
                    </div>]}
                </div>, <PrefixedSelect data-element-id={"plugins-function-implementation-select"} value={type} onChange={e => {
          setType(e.target.value), httpAction || setHttpAction({
            id: (0, UuidUtilitiesApi.f)(),
            name: "",
            url: "",
            method: "GET"
          });
        }} disabled={disabled} options={N} />]}
            </div>, "mcp" === type ? <div>
                {<PluginsMcpConfigExampleButtonView variables={availableVariables.filter(e => "OAUTH_USER_ID_TOKEN" !== e && "OAUTH_USER_ACCESS_TOKEN" !== e)} details={details2} setDetails={setDetails2} disabled={disabled} />}
              </div> : null, "javascript" === type || "http" === type ? <div className={"space-y-2"}>
                {[<div>
                    {[<label className={AccountFormStylesApi.P}>
                        {[<LinguiReact.O id={"7HIUd6"} />, " *"]}
                      </label>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                        {<LinguiReact.O id={"i39oBj"} components={{
              0: <a data-element-id={"plugins-function-spec-docs-link"} className={AccountFormStylesApi.Y} href={"https://platform.openai.com/docs/guides/function-calling"} target={"_blank"} rel={"noreferrer"} />
            }} />}
                      </div>]}
                  </div>, <button data-element-id={"plugins-function-fill-example-spec-button"} type={"button"} onClick={() => {
          B.trim() === JSON.stringify(ChatUtilitiesApi.pz, null, 2) || (!B.trim() || window.confirm(y({
            id: "cKyvOf"
          }))) && q(JSON.stringify(ChatUtilitiesApi.pz, null, 2));
        }} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "flex items-end ms-auto")} disabled={disabled}>
                    {<LinguiReact.O id={"Ft7ytC"} />}
                  </button>, <div>
                    {[<StyledTextarea dir={"ltr"} data-element-id={"plugins-function-spec-textarea"} disabled={disabled} placeholder={y({
            id: "T3l2_7"
          })} autoComplete={"off"} value={B} onChange={e => q(e.target.value)} rows={5} />, <ParserOverridingErrorMessageView value={B} parser={JSON.parse} overridingErrorMessage={y({
            id: "svQd1q"
          })} />]}
                  </div>]}
              </div> : null, "javascript" === type ? <div className={"space-y-2"}>
                {[<div>
                    {[<label className={AccountFormStylesApi.P}>
                        {[<LinguiReact.O id={"uIjGvG"} />, " *"]}
                      </label>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                        {<LinguiReact.O id={"LKCY1R"} components={{
              0: <a data-element-id={"plugins-function-code-docs-link"} className={AccountFormStylesApi.Y} href={links?.pluginsDocs || "/plugins-docs"} target={"_blank"} rel={"noreferrer"} />
            }} />}
                      </div>]}
                  </div>, <StyledTextarea dir={"ltr"} data-element-id={"plugins-function-code-textarea"} disabled={disabled} placeholder={y({
          id: "YoxD8i"
        })} autoComplete={"off"} rows={5} value={V} onChange={e => Q(e.target.value)} />, <LabeledCheckbox data-element-id={"plugins-function-network-access-checkbox"} checked={false !== X} onChange={e => W(e.target.checked)} disabled={disabled} labelClassName={"text-sm"} label={<LinguiReact.O id={"F-nyPd"} />} description={<LinguiReact.O id={"_2Dnct"} />} />]}
              </div> : "http" === type ? <div>
                {httpAction ? <PluginsActionVariablesDocsLinkView readOnly={disabled} httpAction={httpAction} onFieldChange={(e, t) => {
          setHttpAction(s => ({
            ...s,
            [e]: t
          }));
        }} testFunction={runTestHttpAction} variables={ed} /> : null}
              </div> : null, "mcp" === type ? null : <div className={"space-y-2"}>
                {[<div>
                    {[<label className={AccountFormStylesApi.P}>{<LinguiReact.O id={"2o7xcf"} />}</label>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                        {<LinguiReact.O id={"DOSz5a"} />}
                      </div>]}
                  </div>, <PrefixedSelect data-element-id={"plugins-function-output-type-select"} value={es} onChange={e => {
          ea(e.target.value);
        }} disabled={disabled} options={eo} />, "content_blocks" === es ? <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "space-y-2")}>
                      {[<p>{<LinguiReact.O id={"LXUKVZ"} />}</p>, <pre className={"overflow-x-auto whitespace-pre rounded-xl bg-slate-100 dark:bg-white/10 p-3 font-mono text-xs text-slate-900 dark:text-white"}>
                          {JSON.stringify({
              content: [{
                type: "text",
                text: "Created notes.txt"
              }, {
                type: "resource",
                resource: {
                  uri: "file:///notes.txt",
                  mimeType: "text/plain",
                  text: "Hello world"
                }
              }]
            }, null, 2)}
                        </pre>, <p>{<LinguiReact.O id={"j7Wtd3"} />}</p>]}
                    </div> : null]}
              </div>]}
        </div>, ec ? <div className={AccountFormStylesApi.E}>{<LinguiReact.O id={"L6Mhe6"} />}</div> : null]}
    </div>;
}
