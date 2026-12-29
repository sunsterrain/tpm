import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { usePluginFunctionDraft } from "./usePluginFunctionDraft.ts";
import { PLUGIN_FUNCTION_OUTPUT_TYPES } from "./pluginFunctionOutputTypes.ts";
import { PluginFunctionHeader } from "./PluginFunctionHeader.tsx";
import { PluginFunctionSpecField } from "./PluginFunctionSpecField.tsx";
import { PluginFunctionCodeField } from "./PluginFunctionCodeField.tsx";
import { PluginFunctionOutputField } from "./PluginFunctionOutputField.tsx";

import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { pluginFunctionTypeOptions } from "./pluginsHelpers.ts";

import { WarningNotice } from "../../shared/ui/WarningNotice.tsx";
import { McpConnectorSettings } from "./McpConnectorSettings.tsx";
import PluginImportAndValidation from "./PluginImportAndValidation.ts";

import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { McpServerConfigField } from "./McpServerConfigField.tsx";

import { PluginHttpActionEditor } from "./PluginHttpActionEditor.tsx";

import { FieldHeading } from "../../shared/ui/common/FieldHeading.tsx";

import { CollapsedChevron } from "../../shared/ui/icons/CollapsedChevron.tsx";
import { GrowingTextColumn } from "../../shared/ui/text/GrowingTextColumn.tsx";
import { OutlinedFormGroup } from "./ui/OutlinedFormGroup.tsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.tsx";

import type { HttpAction } from "../../shared/types";

interface PluginFunctionsProps {
  pluginFunction: any;
  onChange: (event: any[]) => void;
  availableVariables: any[];
  disabled: boolean;
  links: any;
  runTestHttpAction: (httpActionToTest: HttpAction, testVariables: Record<string, any>) => void;
  onDelete: () => void;
  showDeleteButton: boolean;
  defaultExpanded?: boolean;
}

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
}: PluginFunctionsProps) {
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
  }: any = usePluginFunctionDraft({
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
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {
            implementationTypeOptions.find(
              (item) => item.value === pluginFunction.implementationType,
            )?.label
          }
        </span>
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
      <div className="space-y-4">
        <div className="space-y-2">
          <FieldHeading
            label={
              <>
                <Trans id="Function name" />
                {" *"}
              </>
            }
            hint={<Trans id="Human readable name for the function" />}
          />
          <StyledTextInput
            dir="ltr"
            data-element-id="plugins-function-name-input"
            disabled={disabled}
            placeholder={translate("Add your JS code here...")}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <FieldHeading
            label={
              <>
                <Trans id="Implementation" />
                {" *"}
              </>
            }
            hint={<Trans id="Choose how the function will be run." />}
          />
          <PrefixedSelect
            data-element-id="plugins-function-implementation-select"
            value={type}
            onChange={(event) => changeType(event.target.value)}
            disabled={disabled}
            options={implementationTypeOptions}
          />
        </div>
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
      </div>
      {hasUnsavedChanges ? (
        <WarningNotice>
          <Trans id="You have unsaved changes!" />
        </WarningNotice>
      ) : null}
    </OutlinedFormGroup>
  );
}

function PluginsFunctionExpandButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-xl flex items-center w-full transition-colors px-4 text-start border border-slate-200 dark:border-white/10 hover:bg-slate-900/5 dark:hover:bg-white/10 gap-3 py-3"
      {...props}
    />
  );
}
