import { PluginFunctionSpecField } from "./PluginFunctionSpecField.jsx";
import { PluginFunctionCodeField } from "./PluginFunctionCodeField.jsx";
import { PluginFunctionOutputField } from "./PluginFunctionOutputField.jsx";

import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { pluginFunctionTypeOptions } from "./pluginsHelpers.js";
import { v4 as uuidv4 } from "uuid";
import { DANGER_BUTTON_CLASS } from "../../shared/ui/AccountFormStyles.js";

import { NeutralButton } from "../../shared/ui/NeutralButton.jsx";

import { WarningNotice } from "../../shared/ui/WarningNotice.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { McpConnectorSettings } from "./McpConnectorSettings.jsx";
import PluginImportAndValidation from "./PluginImportAndValidation.js";
import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.js";

import { tryParseJson } from "../../shared/utils/data.js";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useState } from "react";
import stableStringify from "fast-json-stable-stringify";
import { McpServerConfigField } from "./McpServerConfigField.jsx";

import { PluginHttpActionEditor } from "./PluginHttpActionEditor.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { FieldHeading } from "../../shared/ui/common/FieldHeading.jsx";

import { CollapsedChevron } from "../../shared/ui/icons/CollapsedChevron.jsx";
import { GrowingTextColumn } from "../../shared/ui/text/GrowingTextColumn.jsx";
import { OutlinedFormGroup } from "./ui/OutlinedFormGroup.jsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.jsx";
import { PluginsFunctionExpandButton } from "./PluginFunctionsElements.jsx";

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
  const implementationTypeOptions = pluginFunctionTypeOptions.map(({ labelMsg, ...rest }) => ({
    ...rest,
    label: labelMsg ? i18n._(labelMsg) : rest.label,
  }));
  const [isCollapsed, setIsCollapsed] = useState(!defaultExpanded);
  const [name, setName] = useState(pluginFunction.name || "");
  const [type, setType] = useState(pluginFunction.implementationType || "javascript");
  const [json, setJson] = useState(
    pluginFunction.openaiSpec ? JSON.stringify(pluginFunction.openaiSpec, null, 2) : "",
  );
  const [code, setCode] = useState(pluginFunction.code || "");
  const [networkAccess, setNetworkAccess] = useState(pluginFunction.networkAccess);
  const [httpAction, setHttpAction] = useState(pluginFunction.httpAction);
  const [details, setDetails] = useState(pluginFunction.mcpDetails);
  const [outputType, setOutputType] = useState(pluginFunction.outputType || "respond_to_ai");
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
    [pluginFunction.id, name, type, json, code, networkAccess, httpAction, details, outputType],
  );
  const debouncedValue = useDebouncedValue(elevenAPIKey, 300);
  useEffect(() => {
    if (stableStringify(debouncedValue) !== stableStringify(pluginFunction)) {
      try {
        PluginImportAndValidation.validatePluginFunction(debouncedValue);
        onChange(debouncedValue);
      } catch (error) {
        if (!(error instanceof PluginImportAndValidation.PluginFunctionValidationError))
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
  const hasUnsavedChanges = stableStringify(elevenAPIKey) !== stableStringify(savedFunction);
  return isCollapsed ? (
    <PluginsFunctionExpandButton
      data-element-id="plugins-function-expand-button"
      data-element-key={pluginFunction.id}
      type="button"
      onClick={() => setIsCollapsed(false)}
    >
      <McpConnectorSettings type={pluginFunction.implementationType} />
      <GrowingTextColumn>
        <TruncatedTitle>{pluginFunction.name}</TruncatedTitle>
        <Text scale="xs" tone="soft">
          {
            implementationTypeOptions.find(
              (item) => item.value === pluginFunction.implementationType,
            )?.label
          }
        </Text>
      </GrowingTextColumn>
      <CollapsedChevron />
    </PluginsFunctionExpandButton>
  ) : (
    <OutlinedFormGroup data-element-id="plugins-function-item" data-element-key={pluginFunction.id}>
      <WrappingRow align="center" justify="between" gap="3">
        <Row gap="3" minZero>
          <McpConnectorSettings type={type} />
          <TruncatedTitle>{name || pluginFunction.name}</TruncatedTitle>
        </Row>
        <WrappingRow align="center" gap="2">
          {hasUnsavedChanges ? (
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
                  try {
                    PluginImportAndValidation.validatePluginFunction(elevenAPIKey);
                  } catch (error) {
                    if (error instanceof PluginImportAndValidation.PluginFunctionValidationError) {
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
            hint={<Trans id="fK6jx0" /* Human readable name for the function */ />}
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
            hint={<Trans id="LUiMR7" /* Choose how the function will be run. */ />}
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
            options={implementationTypeOptions}
          />
        </Stack>
        {type === "mcp" ? (
          <div>
            <McpServerConfigField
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
          <PluginFunctionSpecField json={json} setJson={setJson} disabled={disabled} />
        ) : null}
        {type === "javascript" ? (
          <PluginFunctionCodeField
            links={links}
            disabled={disabled}
            code={code}
            setCode={setCode}
            networkAccess={networkAccess}
            setNetworkAccess={setNetworkAccess}
          />
        ) : type === "http" ? (
          <div>
            {httpAction ? (
              <PluginHttpActionEditor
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
          <PluginFunctionOutputField
            outputType={outputType}
            setOutputType={setOutputType}
            disabled={disabled}
            options={options}
          />
        )}
      </Stack>
      {hasUnsavedChanges ? (
        <WarningNotice>
          <Trans id="L6Mhe6" /* You have unsaved changes! */ />
        </WarningNotice>
      ) : null}
    </OutlinedFormGroup>
  );
}
