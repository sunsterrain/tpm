import { usePluginFunctionDraft } from "./usePluginFunctionDraft.js";
import { PLUGIN_FUNCTION_OUTPUT_TYPES } from "./pluginFunctionOutputTypes.js";
import { PluginFunctionHeader } from "./PluginFunctionHeader.jsx";
import { PluginFunctionSpecField } from "./PluginFunctionSpecField.jsx";
import { PluginFunctionCodeField } from "./PluginFunctionCodeField.jsx";
import { PluginFunctionOutputField } from "./PluginFunctionOutputField.jsx";

import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { pluginFunctionTypeOptions } from "./pluginsHelpers.js";

import { WarningNotice } from "../../shared/ui/WarningNotice.jsx";
import { McpConnectorSettings } from "./McpConnectorSettings.jsx";
import PluginImportAndValidation from "./PluginImportAndValidation.js";

import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { McpServerConfigField } from "./McpServerConfigField.jsx";

import { PluginHttpActionEditor } from "./PluginHttpActionEditor.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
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
  const {
    name,
    setName,
    type,
    changeType,
    json,
    setJson,
    code,
    setCode,
    networkAccess,
    setNetworkAccess,
    httpAction,
    changeHttpActionField,
    details,
    setDetails,
    outputType,
    setOutputType,
    hasUnsavedChanges,
    discardChanges,
    saveChanges,
  } = usePluginFunctionDraft({
    pluginFunction,
    onChange,
    onSaved: () => setIsCollapsed(true),
  });
  const variables = [
    ...availableVariables,
    ...PluginImportAndValidation.parsedVariablesFromSpec(json),
  ];
  const outputTypeOptions = PLUGIN_FUNCTION_OUTPUT_TYPES.map(({ value, label }) => ({
    value,
    label: translate(label),
  }));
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
      <PluginFunctionHeader
        type={type}
        name={name || pluginFunction.name}
        hasUnsavedChanges={hasUnsavedChanges}
        canDelete={!disabled && showDeleteButton}
        onDiscard={discardChanges}
        onSave={saveChanges}
        onCollapse={() => setIsCollapsed(true)}
        onDelete={onDelete}
      />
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
            onChange={(event) => changeType(event.target.value)}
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
                onFieldChange={changeHttpActionField}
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
            options={outputTypeOptions}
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
