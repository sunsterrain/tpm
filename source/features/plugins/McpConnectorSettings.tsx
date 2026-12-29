import { Text } from "../../shared/ui/Text.tsx";
import { GlobeIcon } from "../../shared/icons/GlobeIcon.tsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.tsx";
import { HammerIcon } from "../../shared/icons/HammerIcon.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";
import {
  ConnectorUrlCard,
  McpTypeInitials,
  McpTypeTile,
  PluginsMcpConnectorTokenSecretField,
} from "./McpConnectorSettingsElements.tsx";
import type { PluginImplementation } from "../../shared/types";

function PluginTypeIcon({ type }: { type: string }) {
  if (type === "mcp" || type === "mcp_http") return <HammerIcon size="4" />;
  if (type === "javascript") return <CodeFileIcon size="4" />;
  if (type === "http") return <GlobeIcon size="4" />;
  return <McpTypeInitials>{type?.substring(0, 2).toUpperCase() || "?"}</McpTypeInitials>;
}

export function McpConnectorSettings({ type }: { type: string | PluginImplementation }) {
  return (
    <McpTypeTile>
      <PluginTypeIcon type={type} />
    </McpTypeTile>
  );
}

interface McpConnectorCredentialsFormProps {
  credentials?: any;
  setCredentials: (credentials: { connectorURL: string; connectorAuthToken: any }) => void;
  disabled?: boolean;
  connectionTestFunction?: (value: { url: string; authToken: string }) => void;
}

export function McpConnectorCredentialsForm({
  credentials = {},
  setCredentials,
  disabled,
  connectionTestFunction,
}: McpConnectorCredentialsFormProps) {
  const { _ } = useLingui();
  const [isTesting, setIsTesting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [connectorURL, setConnectorURL] = useState(credentials?.connectorURL || "");
  const [connectorAuthToken, setConnectorAuthToken] = useState(
    credentials?.connectorAuthToken || "",
  );
  const [hasNoConnectionTestFunction, setHasNoConnectionTestFunction] =
    useState(!connectionTestFunction);
  const testAndSaveConnection = async () => {
    setIsTesting(true);
    setErrorMessage("");
    try {
      await connectionTestFunction?.({
        url: connectorURL,
        authToken: connectorAuthToken,
      });
      setHasNoConnectionTestFunction(true);
    } catch (error: any) {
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
      setIsTesting(false);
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
        <Text as="div" scale="xs" tone="captionGray">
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
        </Text>
      </Stack>
      <ConnectorUrlCard unsaved={hasUnsavedChanges()}>
        <Stack fullWidth>
          <FieldLabel weight="semibold">
            <Trans id="drkIWs" /* Connector URL */ />*
          </FieldLabel>
          <Stack fullWidth my="1">
            <RaisedTextField
              data-element-id="plugins-mcp-connector-url-input"
              disabled={disabled || isTesting}
              type="text"
              placeholder={_({
                id: "SAMK08" /* http://mcp.yourcompany.com:12345 */,
              })}
              focusLineDark="blue"
              lineColor="dark gray-500"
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
              disabled={disabled || isTesting}
              placeholder={_({
                id: "WIY4Wi" /* Authentication token for MCP Connector */,
              })}
              value={connectorAuthToken}
              onChange={setConnectorAuthToken}
            />
          </Stack>
        </Stack>
        {connectionTestFunction && hasNoConnectionTestFunction ? (
          <Text as="div" scale="sm" tone="successLight">
            <Trans id="_8WJU7" /* MCP servers tested successfully! */ />
          </Text>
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
                  loading={isTesting}
                  data-element-id="plugins-mcp-connector-test-button"
                  onClick={testAndSaveConnection}
                  type="submit"
                  data-tooltip-id="global"
                  gap="2"
                  padding="compact"
                  disabled={disabled || isTesting}
                >
                  <Trans id="s7uMvM" /* Test Connection */ />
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
                disabled={disabled || !hasNoConnectionTestFunction || isTesting}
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
              disabled={disabled || isTesting}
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
