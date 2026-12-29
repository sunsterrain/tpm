import type { ComponentProps, MouseEvent, Dispatch, ReactNode, SetStateAction } from "react";

import { Button } from "../../shared/ui/Button.tsx";

import { useMcpConnectionForm } from "./useMcpConnectionForm.ts";
import { McpIconField } from "./McpIconField.tsx";
import { ConnectionField } from "./ui/ConnectionField.tsx";
import { FormFieldLabel } from "./ui/FormFieldLabel.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import { McpDescriptionField } from "./McpDescriptionField.tsx";
import { McpSubmitLabel } from "./McpSubmitLabel.tsx";
import { McpCustomHeadersFields } from "./McpCustomHeadersFields.tsx";
import { McpOAuthClientFields } from "./McpOAuthClientFields.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { useLingui, Trans } from "@lingui/react";

type McpTextFieldProps = Omit<FieldProps, "id" | "label" | "onChange"> & {
  id: string;
  label: ReactNode;
  onChange: Dispatch<SetStateAction<string>>;
};

/** One labelled line of the MCP connection form. Other props go to the input. */
function McpTextField({ id, label, onChange, ...inputProps }: McpTextFieldProps) {
  return (
    <div>
      <FormFieldLabel htmlFor={id}>{label}</FormFieldLabel>
      <ConnectionField id={id} onChange={(event) => onChange(event.target.value)} {...inputProps} />
    </div>
  );
}

interface McpConnectionFormProps {
  onClose: (event: MouseEvent<any>) => void;
  onSubmit: (event: any[]) => void;
  connection?: any;
  callbackURL: string;
}

export function McpConnectionForm({
  onClose,
  onSubmit,
  connection,
  callbackURL,
}: McpConnectionFormProps) {
  const { _: translate } = useLingui();
  const {
    hasConnection,
    url,
    setUrl,
    connectionName,
    setConnectionName,
    connectionDescription,
    setConnectionDescription,
    iconURL,
    setIconURL,
    showsAdvancedOptions,
    setShowsAdvancedOptions,
    hasCustomHeaders,
    setHasCustomHeaders,
    hasCustomOAuth,
    setHasCustomOAuth,
    headerRows,
    setHeaderRows,
    updateHeaderRow,
    clientID,
    setClientID,
    clientSecret,
    setClientSecret,
    locked,
    errorMessage,
    submitConnection,
  } = useMcpConnectionForm({ connection, onSubmit });
  return (
    <div className="space-y-4 w-full max-w-xl mx-auto">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
        {hasConnection ? translate("Edit MCP Connection") : translate("Add Custom MCP Server URL")}
      </h3>
      {errorMessage ? <McpFormError>{errorMessage}</McpFormError> : null}
      <form
        data-element-id="mcp-new-connection-form"
        onSubmit={submitConnection}
        className="space-y-4"
      >
        <McpIconField iconURL={iconURL} setIconURL={setIconURL} disabled={locked} />
        <McpTextField
          data-element-id="mcp-new-url-input"
          dir="ltr"
          id="mcp-url"
          type="url"
          label={
            <>
              {" "}
              <Trans id="Server URL" />
              {" *"}
            </>
          }
          value={url}
          onChange={setUrl}
          placeholder="https://example.com/mcp"
          required={true}
          disabled={locked}
        />
        <McpTextField
          data-element-id="mcp-new-name-input"
          id="mcp-name"
          type="text"
          label={<Trans id="Connection name" />}
          value={connectionName}
          onChange={setConnectionName}
          placeholder={translate("Connection name")}
          disabled={locked}
        />
        <McpDescriptionField
          value={connectionDescription}
          onChange={setConnectionDescription}
          disabled={locked}
        />
        <div>
          <Button
            className="flex items-center gap-2 text-sm focus:outline-none"
            icon={
              showsAdvancedOptions ? (
                <ChevronDownIcon className="w-3 h-3" />
              ) : (
                <ChevronRightIcon className="w-3 h-3" />
              )
            }
            data-element-id="mcp-new-advanced-toggle-button"
            type="button"
            onClick={() => setShowsAdvancedOptions(!showsAdvancedOptions)}
          >
            <Trans id="Advanced options" />
          </Button>
          {showsAdvancedOptions && (
            <div className="mt-3 space-y-6 ps-7">
              <McpCustomHeadersFields
                hasCustomHeaders={hasCustomHeaders}
                setHasCustomHeaders={setHasCustomHeaders}
                locked={locked}
                headerRows={headerRows}
                updateHeaderRow={updateHeaderRow}
                setHeaderRows={setHeaderRows}
              />
              <McpOAuthClientFields
                hasCustomOAuth={hasCustomOAuth}
                setHasCustomOAuth={setHasCustomOAuth}
                locked={locked}
                callbackURL={callbackURL}
                clientID={clientID}
                setClientID={setClientID}
                clientSecret={clientSecret}
                setClientSecret={setClientSecret}
              />
            </div>
          )}
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <ThemedButton
            data-element-id="mcp-new-cancel-button"
            type="button"
            onClick={onClose}
            disabled={locked}
            theme="transparent"
          >
            <Trans id="Cancel" />
          </ThemedButton>
          <ThemedButton
            data-element-id="mcp-new-submit-button"
            type="submit"
            disabled={locked}
            theme="blue"
          >
            <McpSubmitLabel isSending={locked} isEditing={hasConnection} />
          </ThemedButton>
        </div>
      </form>
    </div>
  );
}

function McpFormError(props: ComponentProps<"p">) {
  return (
    <p
      className="text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-sm rounded px-4 py-3 border"
      {...props}
    />
  );
}
