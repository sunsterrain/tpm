import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";

import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { HammerIcon } from "../icons/HammerIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";

import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { GrayCaption } from "../components/common/GrayCaption.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";

import { GreenSmallBlock } from "../components/common/GreenSmallBlock.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { Box } from "../components/ui/Box.jsx";
import { RaisedTextField } from "../components/fields/RaisedTextField.jsx";
import {
  ConnectorUrlCard,
  McpTypeInitials,
  McpTypeTile,
  PluginsMcpConnectorTokenSecretField,
} from "./McpConnectorSettingsElements.jsx";
function McpConnectorSettings({ type }) {
  return (
    <McpTypeTile>
      {type === "mcp" || type === "mcp_http" ? (
        <HammerIcon className="w-4 h-4" />
      ) : type === "javascript" ? (
        <CodeFileIcon className="w-4 h-4" />
      ) : type === "http" ? (
        <GlobeIcon className="w-4 h-4" />
      ) : (
        <McpTypeInitials>
          {type?.substring(0, 2).toUpperCase() || "?"}
        </McpTypeInitials>
      )}
    </McpTypeTile>
  );
}
function McpConnectorCredentialsForm({
  credentials = {},
  setCredentials,
  disabled,
  connectionTestFunction,
}) {
  const { _ } = useLingui();
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [connectorURL, setConnectorURL] = useState(
    credentials?.connectorURL || "",
  );
  const [connectorAuthToken, setConnectorAuthToken] = useState(
    credentials?.connectorAuthToken || "",
  );
  const [hasNoConnectionTestFunction, setHasNoConnectionTestFunction] =
    useState(!connectionTestFunction);
  const handleClick = async () => {
    setShowLoadingSpinner(true);
    setErrorMessage("");
    try {
      await connectionTestFunction?.({
        url: connectorURL,
        authToken: connectorAuthToken,
      });
      setHasNoConnectionTestFunction(true);
    } catch (error) {
      console.error("Error testing connection:", error);
      const { message } = error;
      setErrorMessage(
        _({
          id: "WeMceQ" /* Connection test failed: {message} */,
          values: {
            message,
          },
        }),
      );
      setHasNoConnectionTestFunction(false);
    } finally {
      setShowLoadingSpinner(false);
    }
  };
  const hasUnsavedChanges = () =>
    connectorURL !== (credentials?.connectorURL || "") ||
    connectorAuthToken !== (credentials?.connectorAuthToken || "");
  return (
    <Stack space="2">
      <Stack space="1">
        <Stack weight="medium">
          <Trans id="FDKbTp" /* MCP Connector Config */ />
        </Stack>
        <GrayCaption>
          <Trans
            id="syvk9G"
            /* Learn more about <0>how to use MCP Connector</0> */ components={{
              0: (
                <TextLink
                  data-element-id="plugins-mcp-connector-learn-more-link"
                  variant="link"
                  weight="semibold"
                  href="https://www.typingmind.com/mcp"
                  target="_blank"
                />
              ),
            }}
          />
        </GrayCaption>
      </Stack>
      <ConnectorUrlCard
        className={joinClassNames(
          "dark:border-gray-500",
          hasUnsavedChanges() ? "outline outline-2 outline-orange-500" : "",
        )}
      >
        <Stack fullWidth>
          <FieldLabel weight="semibold">
            <Trans id="drkIWs" /* Connector URL */ />*
          </FieldLabel>
          <Stack fullWidth my="1">
            <RaisedTextField
              data-element-id="plugins-mcp-connector-url-input"
              disabled={disabled || showLoadingSpinner}
              type="text"
              placeholder={_({
                id: "SAMK08" /* http://mcp.yourcompany.com:12345 */,
              })}
              focusLineDark="blue"
              className="dark:border-gray-500"
              autoComplete="off"
              value={connectorURL}
              onChange={(event) => setConnectorURL(event.target.value)}
            />
          </Stack>
        </Stack>
        <Stack fullWidth>
          <FieldLabel weight="semibold">
            <Trans id="qk_EkE" /* Auth Token */ />*
          </FieldLabel>
          <Stack fullWidth my="1">
            <PluginsMcpConnectorTokenSecretField
              data-element-id="plugins-mcp-connector-token-input"
              disabled={disabled || showLoadingSpinner}
              placeholder={_({
                id: "WIY4Wi" /* Authentication token for MCP Connector */,
              })}
              value={connectorAuthToken}
              onChange={setConnectorAuthToken}
            />
          </Stack>
        </Stack>
        {connectionTestFunction && hasNoConnectionTestFunction ? (
          <GreenSmallBlock>
            <Trans id="_8WJU7" /* MCP servers tested successfully! */ />
          </GreenSmallBlock>
        ) : null}
        {errorMessage ? (
          <Box textSize="sm" tone="error" lineClamp="3">
            {errorMessage}
          </Box>
        ) : null}
        {hasUnsavedChanges() ? (
          <SplitRow gap="2" my="4">
            <Row justify="start" gap="2">
              {connectionTestFunction ? (
                <ActionButton
                  data-element-id="plugins-mcp-connector-test-button"
                  onClick={handleClick}
                  type="submit"
                  data-tooltip-id="global"
                  gap="2"
                  padding="compact"
                  disabled={disabled || showLoadingSpinner}
                >
                  {showLoadingSpinner ? <LoadingSpinner /> : null}
                  <span>
                    <Trans id="s7uMvM" /* Test Connection */ />
                  </span>
                </ActionButton>
              ) : null}
              <ActionButton
                data-element-id="plugins-mcp-connector-save-button"
                onClick={() => {
                  setCredentials({
                    connectorURL,
                    connectorAuthToken,
                  });
                  setHasNoConnectionTestFunction(!connectionTestFunction);
                }}
                type="submit"
                variant="success"
                gap="2"
                padding="compact"
                disabled={
                  disabled || !hasNoConnectionTestFunction || showLoadingSpinner
                }
              >
                <span>
                  <Trans id="tfDRzk" /* Save */ />
                </span>
              </ActionButton>
            </Row>
            <ActionButton
              data-element-id="plugins-mcp-connector-discard-button"
              onClick={() => {
                setHasNoConnectionTestFunction(!connectionTestFunction);
                setConnectorURL(credentials?.connectorURL || "");
                setConnectorAuthToken(credentials?.connectorAuthToken || "");
              }}
              type="submit"
              variant="danger"
              gap="2"
              padding="compact"
              disabled={disabled || showLoadingSpinner}
            >
              <span>
                <Trans id="9C6X7Q" /* Discard Changes */ />
              </span>
            </ActionButton>
          </SplitRow>
        ) : null}
      </ConnectorUrlCard>
    </Stack>
  );
}
export { McpConnectorSettings };
export { McpConnectorCredentialsForm };
