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
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
  let { i18n, _: _10 } = useLingui(),
    mapped = pluginFunctionTypeOptions.map(({ labelMsg, ...rest }) => ({
      ...rest,
      label: labelMsg ? i18n._(labelMsg) : rest.label,
    })),
    [_, callback] = React.useState(!defaultExpanded),
    [value, setValue] = React.useState(pluginFunction.name || ""),
    [type, setType] = React.useState(
      pluginFunction.implementationType || "javascript",
    ),
    [value2, setValue2] = React.useState(
      pluginFunction.openaiSpec
        ? JSON.stringify(pluginFunction.openaiSpec, null, 2)
        : "",
    ),
    [value3, setValue3] = React.useState(pluginFunction.code || ""),
    [state, setState] = React.useState(pluginFunction.networkAccess),
    [httpAction, setHttpAction] = React.useState(pluginFunction.httpAction),
    [details2, setDetails2] = React.useState(pluginFunction.mcpDetails),
    [value4, setValue4] = React.useState(
      pluginFunction.outputType || "respond_to_ai",
    ),
    [el, callback2] = React.useState({
      ...pluginFunction,
    }),
    value5 = React.useMemo(
      () => ({
        id: pluginFunction.id,
        name: value,
        implementationType: type,
        openaiSpec: tryParseJson(value2) || "",
        code: value3,
        ...(state === undefined
          ? {}
          : {
              networkAccess: state,
            }),
        httpAction,
        mcpDetails: details2,
        outputType: value4,
      }),
      [
        pluginFunction.id,
        value,
        type,
        value2,
        value3,
        state,
        httpAction,
        details2,
        value4,
      ],
    ),
    debouncedValue = useDebouncedValue(value5, 300);
  React.useEffect(() => {
    if (
      (0, FastJsonStableStringify.default)(debouncedValue) !==
      (0, FastJsonStableStringify.default)(pluginFunction)
    )
      try {
        (0, PluginImportAndValidation.validatePluginFunction)(debouncedValue);
        onChange(debouncedValue);
      } catch (error) {
        if (
          !(
            error instanceof
            PluginImportAndValidation.PluginFunctionValidationError
          )
        )
          throw error;
      }
  }, [debouncedValue]);
  let variables = [
      ...availableVariables,
      ...(0, PluginImportAndValidation.parsedVariablesFromSpec)(value2),
    ],
    options = [
      {
        value: "respond_to_ai",
        label: _10({
          id: "as3prL",
        }),
      },
      {
        value: "content_blocks",
        label: _10({
          id: "DK3lOI",
        }),
      },
      {
        value: "render_markdown",
        label: _10({
          id: "1WgNFX",
        }),
      },
      {
        value: "render_html",
        label: _10({
          id: "lt7xdv",
        }),
      },
      {
        value: "cards",
        label: _10({
          id: "FLPgqR",
        }),
      },
    ],
    matches =
      (0, FastJsonStableStringify.default)(value5) !==
      (0, FastJsonStableStringify.default)(el);
  return _ ? (
    <Button
      data-element-id="plugins-function-expand-button"
      data-element-key={pluginFunction.id}
      type="button"
      onClick={() => callback(false)}
      rounded="xl"
      layout="row"
      fullWidth
      transition="colors"
      padding="wide"
      align="start"
      border
      className="border-slate-200 dark:border-white/10 py-3 gap-3 hover:bg-slate-900/5 dark:hover:bg-white/10"
    >
      <McpConnectorSettings type={pluginFunction.implementationType} />
      <Text minZero grow flex className="flex-col">
        <Text scale="sm" weight="semibold" tone="strong" truncate>
          {pluginFunction.name}
        </Text>
        <Text scale="xs" tone="soft">
          {
            mapped.find(
              (item) => item.value === pluginFunction.implementationType,
            )?.label
          }
        </Text>
      </Text>
      <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
    </Button>
  ) : (
    <Stack
      data-element-id="plugins-function-item"
      data-element-key={pluginFunction.id}
      rounded="xl"
      bordered
      className="border-slate-200 dark:border-white/10"
      padding="4"
      space="4"
    >
      <Stack layout="wrap" align="center" justify="between" gap="3">
        <Stack layout="row" align="center" gap="3" minZero>
          <McpConnectorSettings type={type} />
          <Text scale="sm" weight="semibold" tone="strong" truncate>
            {value || pluginFunction.name}
          </Text>
        </Stack>
        <Stack layout="wrap" align="center" gap="2">
          {matches ? (
            <ReactJsxRuntime.Fragment>
              <ConfirmationButton
                data-element-id="plugins-function-discard-button"
                onConfirmed={() => {
                  onChange(el);
                  setValue(el.name || "");
                  setType(el.implementationType || "javascript");
                  setValue2(
                    el.openaiSpec ? JSON.stringify(el.openaiSpec, null, 2) : "",
                  );
                  setValue3(el.code || "");
                  setState(el.networkAccess);
                  setHttpAction(el.httpAction);
                  setDetails2(el.mcpDetails);
                  setValue4(el.outputType || "respond_to_ai");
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
                      (0, PluginImportAndValidation.validatePluginFunction)(
                        value5,
                      );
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
                    callback2({
                      ...value5,
                    });
                    callback(true);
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
                  callback(true);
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
        </Stack>
      </Stack>
      <Stack space="4">
        <Stack space="2">
          <div>
            <label className={FIELD_LABEL_CLASS}>
              <Trans id="AHOl4W" />
              {" *"}
            </label>
            <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
              <Trans id="fK6jx0" />
            </Stack>
          </div>
          <StyledTextInput
            dir="ltr"
            data-element-id="plugins-function-name-input"
            disabled={disabled}
            placeholder={_10({
              id: "YoxD8i",
            })}
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
        </Stack>
        <Stack space="2">
          <div>
            <label className={FIELD_LABEL_CLASS}>
              <Trans id="N4OVNn" />
              {" *"}
            </label>
            <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
              <Trans id="LUiMR7" />
            </Stack>
          </div>
          <PrefixedSelect
            data-element-id="plugins-function-implementation-select"
            value={type}
            onChange={(event) => {
              setType(event.target.value);
              httpAction ||
                setHttpAction({
                  id: uuidv4(),
                  name: "",
                  url: "",
                  method: "GET",
                });
            }}
            disabled={disabled}
            options={mapped}
          />
        </Stack>
        {type === "mcp" ? (
          <div>
            <PluginsMcpConfigExampleButtonView
              variables={availableVariables.filter(
                (availableVariable) =>
                  availableVariable !== "OAUTH_USER_ID_TOKEN" &&
                  availableVariable !== "OAUTH_USER_ACCESS_TOKEN",
              )}
              details={details2}
              setDetails={setDetails2}
              disabled={disabled}
            />
          </div>
        ) : null}
        {type === "javascript" || type === "http" ? (
          <Stack space="2">
            <div>
              <label className={FIELD_LABEL_CLASS}>
                <Trans id="7HIUd6" />
                {" *"}
              </label>
              <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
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
              </Stack>
            </div>
            <button
              data-element-id="plugins-function-fill-example-spec-button"
              type="button"
              onClick={() => {
                value2.trim() ===
                  JSON.stringify(DEFAULT_FUNCTION_SPEC, null, 2) ||
                  ((!value2.trim() ||
                    window.confirm(
                      _10({
                        id: "cKyvOf",
                      }),
                    )) &&
                    setValue2(JSON.stringify(DEFAULT_FUNCTION_SPEC, null, 2)));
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
                placeholder={_10({
                  id: "T3l2_7",
                })}
                autoComplete="off"
                value={value2}
                onChange={(event) => setValue2(event.target.value)}
                rows={5}
              />
              <ParserOverridingErrorMessageView
                value={value2}
                parser={JSON.parse}
                overridingErrorMessage={_10({
                  id: "svQd1q",
                })}
              />
            </div>
          </Stack>
        ) : null}
        {type === "javascript" ? (
          <Stack space="2">
            <div>
              <label className={FIELD_LABEL_CLASS}>
                <Trans id="uIjGvG" />
                {" *"}
              </label>
              <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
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
              </Stack>
            </div>
            <StyledTextarea
              dir="ltr"
              data-element-id="plugins-function-code-textarea"
              disabled={disabled}
              placeholder={_10({
                id: "YoxD8i",
              })}
              autoComplete="off"
              rows={5}
              value={value3}
              onChange={(event) => setValue3(event.target.value)}
            />
            <LabeledCheckbox
              data-element-id="plugins-function-network-access-checkbox"
              checked={state !== false}
              onChange={(event) => setState(event.target.checked)}
              disabled={disabled}
              labelClassName="text-sm"
              label={<Trans id="F-nyPd" />}
              description={<Trans id="_2Dnct" />}
            />
          </Stack>
        ) : type === "http" ? (
          <div>
            {httpAction ? (
              <PluginsActionVariablesDocsLinkView
                readOnly={disabled}
                httpAction={httpAction}
                onFieldChange={(event, value6) => {
                  setHttpAction((previousHttpAction) => ({
                    ...previousHttpAction,
                    [event]: value6,
                  }));
                }}
                testFunction={runTestHttpAction}
                variables={variables}
              />
            ) : null}
          </div>
        ) : null}
        {type === "mcp" ? null : (
          <Stack space="2">
            <div>
              <label className={FIELD_LABEL_CLASS}>
                <Trans id="2o7xcf" />
              </label>
              <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
                <Trans id="DOSz5a" />
              </Stack>
            </div>
            <PrefixedSelect
              data-element-id="plugins-function-output-type-select"
              value={value4}
              onChange={(event) => {
                setValue4(event.target.value);
              }}
              disabled={disabled}
              options={options}
            />
            {value4 === "content_blocks" ? (
              <Stack space="2" className={joinClassNames(MUTED_TEXT_CLASS)}>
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
              </Stack>
            ) : null}
          </Stack>
        )}
      </Stack>
      {matches ? (
        <div className={WARNING_NOTICE_CLASS}>
          <Trans id="L6Mhe6" />
        </div>
      ) : null}
    </Stack>
  );
}
