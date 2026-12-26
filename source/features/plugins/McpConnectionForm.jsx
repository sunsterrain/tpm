import { useMcpConnectionForm } from "./useMcpConnectionForm.ts";
import { McpIconField } from "./McpIconField.jsx";
import { McpTextField } from "./McpTextField.jsx";
import { McpDescriptionField } from "./McpDescriptionField.jsx";
import { McpSubmitLabel } from "./McpSubmitLabel.jsx";
import { McpCustomHeadersFields } from "./McpCustomHeadersFields.jsx";
import { McpOAuthClientFields } from "./McpOAuthClientFields.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";

import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";

import {
  McpConnectionActions,
  McpConnectionFields,
  McpFormError,
  McpFormHeading,
  McpNewAdvancedToggle,
} from "./McpConnectionFormElements.jsx";

export function McpConnectionForm({ onClose, onSubmit, connection, callbackURL }) {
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
    <McpConnectionFields>
      <McpFormHeading>
        {hasConnection
          ? translate({
              id: "d_pX-f" /* Edit MCP Connection */,
            })
          : translate({
              id: "V57Qz9" /* Add Custom MCP Server URL */,
            })}
      </McpFormHeading>
      {errorMessage ? <McpFormError>{errorMessage}</McpFormError> : null}
      <Stack
        as="form"
        data-element-id="mcp-new-connection-form"
        onSubmit={submitConnection}
        space="4"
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
              <Trans id="9rG25a" /* Server URL */ />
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
          label={<Trans id="JEoqaL" /* Connection name */ />}
          value={connectionName}
          onChange={setConnectionName}
          placeholder={translate({
            id: "JEoqaL" /* Connection name */,
          })}
          disabled={locked}
        />
        <McpDescriptionField
          value={connectionDescription}
          onChange={setConnectionDescription}
          disabled={locked}
        />
        <div>
          <McpNewAdvancedToggle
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
            <Trans id="x4BdSX" /* Advanced options */ />
          </McpNewAdvancedToggle>
          {showsAdvancedOptions && (
            <Stack mt="3" space="6" ps="7">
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
            </Stack>
          )}
        </div>
        <McpConnectionActions>
          <ThemedButton
            data-element-id="mcp-new-cancel-button"
            type="button"
            onClick={onClose}
            disabled={locked}
            theme="transparent"
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </ThemedButton>
          <ThemedButton
            data-element-id="mcp-new-submit-button"
            type="submit"
            disabled={locked}
            theme="blue"
          >
            <McpSubmitLabel isSending={locked} isEditing={hasConnection} />
          </ThemedButton>
        </McpConnectionActions>
      </Stack>
    </McpConnectionFields>
  );
}
