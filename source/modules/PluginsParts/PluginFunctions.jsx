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
import { v4 as uuidv4 } from "uuid";
import {
  DANGER_BUTTON_CLASS,
  MUTED_TEXT_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { InlineLink } from "../components/ui/InlineLink.jsx";
import { NeutralButton } from "../components/ui/NeutralButton.jsx";
import { TextLinkButton } from "../components/ui/TextLinkButton.jsx";
import { WarningNotice } from "../components/ui/WarningNotice.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { McpConnectorSettings } from "../plugins/McpConnectorSettings.jsx";
import PluginImportAndValidation from "../plugins/PluginImportAndValidation.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { tryParseJson, DEFAULT_FUNCTION_SPEC } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useState } from "react";
import stableStringify from "fast-json-stable-stringify";
import { PluginsMcpConfigExampleButton } from "./PluginsMcpConfigExampleButton.jsx";
import { ParserOverridingErrorMessageView } from "./ParserOverridingErrorMessageView.jsx";
import { PluginsActionVariablesDocsLink } from "./PluginsActionVariablesDocsLink.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { FieldHeading } from "../components/common/FieldHeading.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Preformatted } from "../components/ui/Preformatted.jsx";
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
  const { i18n, _: translate } = useLingui();
  const mapped = pluginFunctionTypeOptions.map(({ labelMsg, ...rest }) => ({
    ...rest,
    label: labelMsg ? i18n._(labelMsg) : rest.label,
  }));
  const [isCollapsed, setIsCollapsed] = useState(!defaultExpanded);
  const [name, setName] = useState(pluginFunction.name || "");
  const [type, setType] = useState(
    pluginFunction.implementationType || "javascript",
  );
  const [json, setJson] = useState(
    pluginFunction.openaiSpec
      ? JSON.stringify(pluginFunction.openaiSpec, null, 2)
      : "",
  );
  const [code, setCode] = useState(pluginFunction.code || "");
  const [networkAccess, setNetworkAccess] = useState(
    pluginFunction.networkAccess,
  );
  const [httpAction, setHttpAction] = useState(pluginFunction.httpAction);
  const [details, setDetails] = useState(pluginFunction.mcpDetails);
  const [outputType, setOutputType] = useState(
    pluginFunction.outputType || "respond_to_ai",
  );
  const [savedFunction, setSavedFunction] = useState({
    ...pluginFunction,
  });
  const elevenAPIKey = useMemo(
    () => ({
      id: pluginFunction.id,
      name,
      implementationType: type,
      openaiSpec: tryParseJson(json) || "",
      code,
      ...(networkAccess === undefined
        ? {}
        : {
            networkAccess,
          }),
      httpAction,
      mcpDetails: details,
      outputType,
    }),
    [
      pluginFunction.id,
      name,
      type,
      json,
      code,
      networkAccess,
      httpAction,
      details,
      outputType,
    ],
  );
  const debouncedValue = useDebouncedValue(elevenAPIKey, 300);
  useEffect(() => {
    if (stableStringify(debouncedValue) !== stableStringify(pluginFunction)) {
      try {
        PluginImportAndValidation.validatePluginFunction(debouncedValue);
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
    }
  }, [debouncedValue]);
  const variables = [
    ...availableVariables,
    ...PluginImportAndValidation.parsedVariablesFromSpec(json),
  ];
  const options = [
    {
      value: "respond_to_ai",
      label: translate({
        id: "as3prL" /* Give output to the AI */,
      }),
    },
    {
      value: "content_blocks",
      label: translate({
        id: "DK3lOI" /* Give text and files to the AI */,
      }),
    },
    {
      value: "render_markdown",
      label: translate({
        id: "1WgNFX" /* Render output as markdown */,
      }),
    },
    {
      value: "render_html",
      label: translate({
        id: "lt7xdv" /* Render output as interactive HTML */,
      }),
    },
    {
      value: "cards",
      label: translate({
        id: "FLPgqR" /* Render as TypingMind Cards */,
      }),
    },
  ];
  const matches =
    stableStringify(elevenAPIKey) !== stableStringify(savedFunction);
  return isCollapsed ? (
    <Button
      data-element-id="plugins-function-expand-button"
      data-element-key={pluginFunction.id}
      type="button"
      onClick={() => setIsCollapsed(false)}
      rounded="xl"
      layout="row"
      fullWidth
      transition="colors"
      padding="wide"
      align="start"
      border
      line="slateGlass"
      hoverFill="glassFaint"
      gap="3"
      py="3"
    >
      <McpConnectorSettings type={pluginFunction.implementationType} />
      <Text minZero grow flex column>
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
      line="slateGlass"
      padding="4"
      space="4"
    >
      <WrappingRow align="center" justify="between" gap="3">
        <Row gap="3" minZero>
          <McpConnectorSettings type={type} />
          <Text scale="sm" weight="semibold" tone="strong" truncate>
            {name || pluginFunction.name}
          </Text>
        </Row>
        <WrappingRow align="center" gap="2">
          {matches ? (
            <>
              <ConfirmationButton
                data-element-id="plugins-function-discard-button"
                onConfirmed={() => {
                  onChange(savedFunction);
                  setName(savedFunction.name || "");
                  setType(savedFunction.implementationType || "javascript");
                  setJson(
                    savedFunction.openaiSpec
                      ? JSON.stringify(savedFunction.openaiSpec, null, 2)
                      : "",
                  );
                  setCode(savedFunction.code || "");
                  setNetworkAccess(savedFunction.networkAccess);
                  setHttpAction(savedFunction.httpAction);
                  setDetails(savedFunction.mcpDetails);
                  setOutputType(savedFunction.outputType || "respond_to_ai");
                }}
                confirmText={() => (
                  <ThemedButton
                    data-element-id="plugins-function-discard-confirm-button"
                    text="sm"
                    as="span"
                    theme="light-slate"
                  >
                    <CloseIcon className="w-4 h-4" />
                    <span>
                      <Trans id="Aqw8Kb" /* Sure? */ />
                    </span>
                  </ThemedButton>
                )}
              >
                <ThemedButton
                  data-element-id="plugins-function-discard-initial-button"
                  text="sm"
                  as="span"
                  theme="light-slate"
                >
                  <CloseIcon className="w-4 h-4" />
                  <span>
                    <Trans id="3EbjfR" /* Discard changes */ />
                  </span>
                </ThemedButton>
              </ConfirmationButton>
              <ThemedButton
                data-element-id="plugins-function-save-button"
                text="sm"
                onClick={() => {
                  (() => {
                    try {
                      PluginImportAndValidation.validatePluginFunction(
                        elevenAPIKey,
                      );
                    } catch (error) {
                      if (
                        error instanceof
                        PluginImportAndValidation.PluginFunctionValidationError
                      ) {
                        toast.error(
                          handleI18nMessage({
                            i18n,
                            message: error.message,
                          }),
                        );
                        return;
                      }
                      throw error;
                    }
                    setSavedFunction({
                      ...elevenAPIKey,
                    });
                    setIsCollapsed(true);
                  })();
                }}
              >
                <CheckIcon className="w-4 h-4" />
                <span>
                  <Trans id="y3aU20" /* Save changes */ />
                </span>
              </ThemedButton>
            </>
          ) : (
            <>
              <NeutralButton
                data-element-id="plugins-function-collapse-button"
                type="button"
                onClick={() => {
                  setIsCollapsed(true);
                }}
              >
                <ChevronUpIcon className="w-4 h-4" />
                <span>
                  <Trans id="H86f9p" /* Collapse */ />
                </span>
              </NeutralButton>
              {disabled || !showDeleteButton ? null : (
                <ConfirmationButton
                  data-element-id="plugins-function-remove-button"
                  onConfirmed={() => {
                    onDelete();
                  }}
                  className={DANGER_BUTTON_CLASS}
                  confirmText={() => (
                    <>
                      <TrashIcon className="w-4 h-4" />
                      <span>
                        <Trans id="Aqw8Kb" /* Sure? */ />
                      </span>
                    </>
                  )}
                >
                  <TrashIcon className="w-4 h-4" />
                  <span>
                    <Trans id="t_YqKh" /* Remove */ />
                  </span>
                </ConfirmationButton>
              )}
            </>
          )}
        </WrappingRow>
      </WrappingRow>
      <Stack space="4">
        <Stack space="2">
          <FieldHeading
            label={
              <>
                <Trans id="AHOl4W" /* Function name */ />
                {" *"}
              </>
            }
            hint={
              <Trans id="fK6jx0" /* Human readable name for the function */ />
            }
          />
          <StyledTextInput
            dir="ltr"
            data-element-id="plugins-function-name-input"
            disabled={disabled}
            placeholder={translate({
              id: "YoxD8i" /* Add your JS code here... */,
            })}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </Stack>
        <Stack space="2">
          <FieldHeading
            label={
              <>
                <Trans id="N4OVNn" /* Implementation */ />
                {" *"}
              </>
            }
            hint={
              <Trans id="LUiMR7" /* Choose how the function will be run. */ />
            }
          />
          <PrefixedSelect
            data-element-id="plugins-function-implementation-select"
            value={type}
            onChange={(event) => {
              setType(event.target.value);
              if (!httpAction) {
                setHttpAction({
                  id: uuidv4(),
                  name: "",
                  url: "",
                  method: "GET",
                });
              }
            }}
            disabled={disabled}
            options={mapped}
          />
        </Stack>
        {type === "mcp" ? (
          <div>
            <PluginsMcpConfigExampleButton
              variables={availableVariables.filter(
                (availableVariable) =>
                  availableVariable !== "OAUTH_USER_ID_TOKEN" &&
                  availableVariable !== "OAUTH_USER_ACCESS_TOKEN",
              )}
              details={details}
              setDetails={setDetails}
              disabled={disabled}
            />
          </div>
        ) : null}
        {type === "javascript" || type === "http" ? (
          <Stack space="2">
            <FieldHeading
              label={
                <>
                  <Trans id="7HIUd6" /* OpenAI Function Spec */ />
                  {" *"}
                </>
              }
              hint={
                <Trans
                  id="i39oBj"
                  /* A JSON string that describes to the AI assistant what the function does and how to use it.... */ components={{
                    0: (
                      <InlineLink
                        data-element-id="plugins-function-spec-docs-link"
                        href="https://platform.openai.com/docs/guides/function-calling"
                        target="_blank"
                        rel="noreferrer"
                      />
                    ),
                  }}
                />
              }
            />
            <TextLinkButton
              data-element-id="plugins-function-fill-example-spec-button"
              type="button"
              onClick={() => {
                if (
                  json.trim() !==
                    JSON.stringify(DEFAULT_FUNCTION_SPEC, null, 2) &&
                  (!json.trim() ||
                    window.confirm(
                      translate({
                        id: "cKyvOf" /* This will overwrite your current OpenAI Function Spec. Are you sure? */,
                      }),
                    ))
                ) {
                  setJson(JSON.stringify(DEFAULT_FUNCTION_SPEC, null, 2));
                }
              }}
              className="flex items-end ms-auto"
              disabled={disabled}
            >
              <Trans id="Ft7ytC" /* Fill example OpenAI Spec */ />
            </TextLinkButton>
            <div>
              <StyledTextarea
                dir="ltr"
                data-element-id="plugins-function-spec-textarea"
                disabled={disabled}
                placeholder={translate({
                  id: "T3l2_7" /* Put your OpenAI Function Spec here... */,
                })}
                autoComplete="off"
                value={json}
                onChange={(event) => setJson(event.target.value)}
                rows={5}
              />
              <ParserOverridingErrorMessageView
                json={json}
                parser={JSON.parse}
                overridingErrorMessage={translate({
                  id: "svQd1q" /* Invalid OpenAI Function Spec. Please check your JSON. */,
                })}
              />
            </div>
          </Stack>
        ) : null}
        {type === "javascript" ? (
          <Stack space="2">
            <FieldHeading
              label={
                <>
                  <Trans id="uIjGvG" /* JavaScript Code Implementation */ />
                  {" *"}
                </>
              }
              hint={
                <Trans
                  id="LKCY1R"
                  /* The code that will be executed when the function is called. Must be a valid JavaScript cod... */ components={{
                    0: (
                      <InlineLink
                        data-element-id="plugins-function-code-docs-link"
                        href={links?.pluginsDocs || "/plugins-docs"}
                        target="_blank"
                        rel="noreferrer"
                      />
                    ),
                  }}
                />
              }
            />
            <StyledTextarea
              dir="ltr"
              data-element-id="plugins-function-code-textarea"
              disabled={disabled}
              placeholder={translate({
                id: "YoxD8i" /* Add your JS code here... */,
              })}
              autoComplete="off"
              rows={5}
              value={code}
              onChange={(event) => setCode(event.target.value)}
            />
            <LabeledCheckbox
              data-element-id="plugins-function-network-access-checkbox"
              checked={networkAccess !== false}
              onChange={(event) => setNetworkAccess(event.target.checked)}
              disabled={disabled}
              labelClassName="text-sm"
              label={<Trans id="F-nyPd" /* Allow network access */ />}
              description={
                <Trans
                  id="_2Dnct" /* When disabled, the sandbox restricts network access. */
                />
              }
            />
          </Stack>
        ) : type === "http" ? (
          <div>
            {httpAction ? (
              <PluginsActionVariablesDocsLink
                readOnly={disabled}
                httpAction={httpAction}
                onFieldChange={(event, fieldValue) => {
                  setHttpAction((previousHttpAction) => ({
                    ...previousHttpAction,
                    [event]: fieldValue,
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
            <FieldHeading
              label={<Trans id="2o7xcf" /* Output Options */ />}
              hint={
                <Trans
                  id="DOSz5a" /* By default, the function's output will be given to the AI and then the AI will decide how... */
                />
              }
            />
            <PrefixedSelect
              data-element-id="plugins-function-output-type-select"
              value={outputType}
              onChange={(event) => {
                setOutputType(event.target.value);
              }}
              disabled={disabled}
              options={options}
            />
            {outputType === "content_blocks" ? (
              <Stack space="2" className={joinClassNames(MUTED_TEXT_CLASS)}>
                <p>
                  <Trans
                    id="LXUKVZ" /* Return an object with a content array. Text blocks go to the AI, and embedded resources ar... */
                  />
                </p>
                <Preformatted
                  tone="strong"
                  fill="slate"
                  scale="xs"
                  rounded="xl"
                  padding="3"
                  mono
                  scroll="x"
                  wrapText="keep"
                >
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
                </Preformatted>
                <p>
                  <Trans
                    id="j7Wtd3" /* For binary files, use resource.blob with base64 data instead of resource.text, and set the... */
                  />
                </p>
              </Stack>
            ) : null}
          </Stack>
        )}
      </Stack>
      {matches ? (
        <WarningNotice>
          <Trans id="L6Mhe6" /* You have unsaved changes! */ />
        </WarningNotice>
      ) : null}
    </Stack>
  );
}
