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
import { pluginFunctionTypeOptions } from "../Plugins.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import {
  NEUTRAL_BUTTON_CLASS,
  DANGER_BUTTON_CLASS,
  FIELD_LABEL_CLASS,
  MUTED_TEXT_CLASS,
  INLINE_LINK_CLASS,
  LINK_BUTTON_CLASS,
  WARNING_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { McpConnectorSettings } from "../plugins/McpConnectorSettings.jsx";
import PluginImportAndValidation from "../plugins/PluginImportAndValidation.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import {
  tryParseJson,
  joinClassNames,
  DEFAULT_FUNCTION_SPEC,
} from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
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
  defaultExpanded = false,
}) {
  let { i18n, _: y } = useLingui(),
    N = pluginFunctionTypeOptions.map(({ labelMsg, ...t }) => ({
      ...t,
      label: labelMsg ? i18n._(labelMsg) : t.label,
    })),
    [_, A] = React.useState(!defaultExpanded),
    [H, K] = React.useState(pluginFunction.name || ""),
    [type, setType] = React.useState(
      pluginFunction.implementationType || "javascript",
    ),
    [B, q] = React.useState(
      pluginFunction.openaiSpec
        ? JSON.stringify(pluginFunction.openaiSpec, null, 2)
        : "",
    ),
    [V, Q] = React.useState(pluginFunction.code || ""),
    [X, W] = React.useState(pluginFunction.networkAccess),
    [httpAction, setHttpAction] = React.useState(pluginFunction.httpAction),
    [details2, setDetails2] = React.useState(pluginFunction.mcpDetails),
    [es, ea] = React.useState(pluginFunction.outputType || "respond_to_ai"),
    [el, ei] = React.useState({
      ...pluginFunction,
    }),
    en = React.useMemo(
      () => ({
        id: pluginFunction.id,
        name: H,
        implementationType: type,
        openaiSpec: tryParseJson(B) || "",
        code: V,
        ...(void 0 === X
          ? {}
          : {
              networkAccess: X,
            }),
        httpAction,
        mcpDetails: details2,
        outputType: es,
      }),
      [pluginFunction.id, H, type, B, V, X, httpAction, details2, es],
    ),
    er = useDebouncedValue(en, 300);
  React.useEffect(() => {
    if (
      (0, FastJsonStableStringify.default)(er) !==
      (0, FastJsonStableStringify.default)(pluginFunction)
    )
      try {
        (0, PluginImportAndValidation.validatePluginFunction)(er);
        onChange(er);
      } catch (error) {
        if (
          !(
            error instanceof
            PluginImportAndValidation.PluginFunctionValidationError
          )
        )
          throw error;
      }
  }, [er]);
  let ed = [
      ...availableVariables,
      ...(0, PluginImportAndValidation.parsedVariablesFromSpec)(B),
    ],
    eo = [
      {
        value: "respond_to_ai",
        label: y({
          id: "as3prL",
        }),
      },
      {
        value: "content_blocks",
        label: y({
          id: "DK3lOI",
        }),
      },
      {
        value: "render_markdown",
        label: y({
          id: "1WgNFX",
        }),
      },
      {
        value: "render_html",
        label: y({
          id: "lt7xdv",
        }),
      },
      {
        value: "cards",
        label: y({
          id: "FLPgqR",
        }),
      },
    ],
    ec =
      (0, FastJsonStableStringify.default)(en) !==
      (0, FastJsonStableStringify.default)(el);
  return _ ? (
    <button
      data-element-id="plugins-function-expand-button"
      data-element-key={pluginFunction.id}
      type="button"
      onClick={() => A(false)}
      className="w-full rounded-xl border border-slate-200 dark:border-white/10 px-4 py-3 flex items-center gap-3 text-start hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors"
    >
      <McpConnectorSettings type={pluginFunction.implementationType} />
      <span className="min-w-0 flex-1 flex flex-col">
        <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
          {pluginFunction.name}
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {N.find((t) => t.value === pluginFunction.implementationType)?.label}
        </span>
      </span>
      <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
    </button>
  ) : (
    <div
      data-element-id="plugins-function-item"
      data-element-key={pluginFunction.id}
      className="rounded-xl border border-slate-200 dark:border-white/10 p-4 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <McpConnectorSettings type={type} />
          <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
            {H || pluginFunction.name}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {ec ? (
            <ReactJsxRuntime.Fragment>
              <ConfirmationButton
                data-element-id="plugins-function-discard-button"
                onConfirmed={() => {
                  onChange(el);
                  K(el.name || "");
                  setType(el.implementationType || "javascript");
                  q(
                    el.openaiSpec ? JSON.stringify(el.openaiSpec, null, 2) : "",
                  );
                  Q(el.code || "");
                  W(el.networkAccess);
                  setHttpAction(el.httpAction);
                  setDetails2(el.mcpDetails);
                  ea(el.outputType || "respond_to_ai");
                }}
                confirmText={() => (
                  <ThemedButton
                    data-element-id="plugins-function-discard-confirm-button"
                    className="!text-sm"
                    as="span"
                    theme="light-slate"
                  >
                    <CloseIcon className="w-4 h-4" />
                    <span>
                      <Trans id="Aqw8Kb" />
                    </span>
                  </ThemedButton>
                )}
              >
                <ThemedButton
                  data-element-id="plugins-function-discard-initial-button"
                  className="!text-sm"
                  as="span"
                  theme="light-slate"
                >
                  <CloseIcon className="w-4 h-4" />
                  <span>
                    <Trans id="3EbjfR" />
                  </span>
                </ThemedButton>
              </ConfirmationButton>
              <ThemedButton
                data-element-id="plugins-function-save-button"
                className="!text-sm"
                onClick={() => {
                  (() => {
                    try {
                      (0, PluginImportAndValidation.validatePluginFunction)(en);
                    } catch (error) {
                      if (
                        error instanceof
                        PluginImportAndValidation.PluginFunctionValidationError
                      )
                        return void toast.error(
                          handleI18nMessage({
                            i18n,
                            message: error.message,
                          }),
                        );
                      throw error;
                    }
                    ei({
                      ...en,
                    });
                    A(true);
                  })();
                }}
              >
                <CheckIcon className="w-4 h-4" />
                <span>
                  <Trans id="y3aU20" />
                </span>
              </ThemedButton>
            </ReactJsxRuntime.Fragment>
          ) : (
            <ReactJsxRuntime.Fragment>
              <button
                data-element-id="plugins-function-collapse-button"
                type="button"
                onClick={() => {
                  A(true);
                }}
                className={NEUTRAL_BUTTON_CLASS}
              >
                <ChevronUpIcon className="w-4 h-4" />
                <span>
                  <Trans id="H86f9p" />
                </span>
              </button>
              {disabled || !showDeleteButton ? null : (
                <ConfirmationButton
                  data-element-id="plugins-function-remove-button"
                  onConfirmed={() => {
                    onDelete();
                  }}
                  className={DANGER_BUTTON_CLASS}
                  confirmText={() => (
                    <ReactJsxRuntime.Fragment>
                      <TrashIcon className="w-4 h-4" />
                      <span>
                        <Trans id="Aqw8Kb" />
                      </span>
                    </ReactJsxRuntime.Fragment>
                  )}
                >
                  <TrashIcon className="w-4 h-4" />
                  <span>
                    <Trans id="t_YqKh" />
                  </span>
                </ConfirmationButton>
              )}
            </ReactJsxRuntime.Fragment>
          )}
        </div>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <div>
            <label className={FIELD_LABEL_CLASS}>
              <Trans id="AHOl4W" />
              {" *"}
            </label>
            <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
              <Trans id="fK6jx0" />
            </div>
          </div>
          <StyledTextInput
            dir="ltr"
            data-element-id="plugins-function-name-input"
            disabled={disabled}
            placeholder={y({
              id: "YoxD8i",
            })}
            value={H}
            onChange={(e) => K(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <div>
            <label className={FIELD_LABEL_CLASS}>
              <Trans id="N4OVNn" />
              {" *"}
            </label>
            <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
              <Trans id="LUiMR7" />
            </div>
          </div>
          <PrefixedSelect
            data-element-id="plugins-function-implementation-select"
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              httpAction ||
                setHttpAction({
                  id: uuidv4(),
                  name: "",
                  url: "",
                  method: "GET",
                });
            }}
            disabled={disabled}
            options={N}
          />
        </div>
        {"mcp" === type ? (
          <div>
            <PluginsMcpConfigExampleButtonView
              variables={availableVariables.filter(
                (e) =>
                  "OAUTH_USER_ID_TOKEN" !== e &&
                  "OAUTH_USER_ACCESS_TOKEN" !== e,
              )}
              details={details2}
              setDetails={setDetails2}
              disabled={disabled}
            />
          </div>
        ) : null}
        {"javascript" === type || "http" === type ? (
          <div className="space-y-2">
            <div>
              <label className={FIELD_LABEL_CLASS}>
                <Trans id="7HIUd6" />
                {" *"}
              </label>
              <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                <Trans
                  id="i39oBj"
                  components={{
                    0: (
                      <a
                        data-element-id="plugins-function-spec-docs-link"
                        className={INLINE_LINK_CLASS}
                        href="https://platform.openai.com/docs/guides/function-calling"
                        target="_blank"
                        rel="noreferrer"
                      />
                    ),
                  }}
                />
              </div>
            </div>
            <button
              data-element-id="plugins-function-fill-example-spec-button"
              type="button"
              onClick={() => {
                B.trim() === JSON.stringify(DEFAULT_FUNCTION_SPEC, null, 2) ||
                  ((!B.trim() ||
                    window.confirm(
                      y({
                        id: "cKyvOf",
                      }),
                    )) &&
                    q(JSON.stringify(DEFAULT_FUNCTION_SPEC, null, 2)));
              }}
              className={joinClassNames(
                LINK_BUTTON_CLASS,
                "flex items-end ms-auto",
              )}
              disabled={disabled}
            >
              <Trans id="Ft7ytC" />
            </button>
            <div>
              <StyledTextarea
                dir="ltr"
                data-element-id="plugins-function-spec-textarea"
                disabled={disabled}
                placeholder={y({
                  id: "T3l2_7",
                })}
                autoComplete="off"
                value={B}
                onChange={(e) => q(e.target.value)}
                rows={5}
              />
              <ParserOverridingErrorMessageView
                value={B}
                parser={JSON.parse}
                overridingErrorMessage={y({
                  id: "svQd1q",
                })}
              />
            </div>
          </div>
        ) : null}
        {"javascript" === type ? (
          <div className="space-y-2">
            <div>
              <label className={FIELD_LABEL_CLASS}>
                <Trans id="uIjGvG" />
                {" *"}
              </label>
              <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                <Trans
                  id="LKCY1R"
                  components={{
                    0: (
                      <a
                        data-element-id="plugins-function-code-docs-link"
                        className={INLINE_LINK_CLASS}
                        href={links?.pluginsDocs || "/plugins-docs"}
                        target="_blank"
                        rel="noreferrer"
                      />
                    ),
                  }}
                />
              </div>
            </div>
            <StyledTextarea
              dir="ltr"
              data-element-id="plugins-function-code-textarea"
              disabled={disabled}
              placeholder={y({
                id: "YoxD8i",
              })}
              autoComplete="off"
              rows={5}
              value={V}
              onChange={(e) => Q(e.target.value)}
            />
            <LabeledCheckbox
              data-element-id="plugins-function-network-access-checkbox"
              checked={false !== X}
              onChange={(e) => W(e.target.checked)}
              disabled={disabled}
              labelClassName="text-sm"
              label={<Trans id="F-nyPd" />}
              description={<Trans id="_2Dnct" />}
            />
          </div>
        ) : "http" === type ? (
          <div>
            {httpAction ? (
              <PluginsActionVariablesDocsLinkView
                readOnly={disabled}
                httpAction={httpAction}
                onFieldChange={(e, t) => {
                  setHttpAction((s) => ({
                    ...s,
                    [e]: t,
                  }));
                }}
                testFunction={runTestHttpAction}
                variables={ed}
              />
            ) : null}
          </div>
        ) : null}
        {"mcp" === type ? null : (
          <div className="space-y-2">
            <div>
              <label className={FIELD_LABEL_CLASS}>
                <Trans id="2o7xcf" />
              </label>
              <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                <Trans id="DOSz5a" />
              </div>
            </div>
            <PrefixedSelect
              data-element-id="plugins-function-output-type-select"
              value={es}
              onChange={(e) => {
                ea(e.target.value);
              }}
              disabled={disabled}
              options={eo}
            />
            {"content_blocks" === es ? (
              <div className={joinClassNames(MUTED_TEXT_CLASS, "space-y-2")}>
                <p>
                  <Trans id="LXUKVZ" />
                </p>
                <pre className="overflow-x-auto whitespace-pre rounded-xl bg-slate-100 dark:bg-white/10 p-3 font-mono text-xs text-slate-900 dark:text-white">
                  {JSON.stringify(
                    {
                      content: [
                        {
                          type: "text",
                          text: "Created notes.txt",
                        },
                        {
                          type: "resource",
                          resource: {
                            uri: "file:///notes.txt",
                            mimeType: "text/plain",
                            text: "Hello world",
                          },
                        },
                      ],
                    },
                    null,
                    2,
                  )}
                </pre>
                <p>
                  <Trans id="j7Wtd3" />
                </p>
              </div>
            ) : null}
          </div>
        )}
      </div>
      {ec ? (
        <div className={WARNING_NOTICE_CLASS}>
          <Trans id="L6Mhe6" />
        </div>
      ) : null}
    </div>
  );
}
