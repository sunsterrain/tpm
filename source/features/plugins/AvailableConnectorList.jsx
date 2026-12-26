import { Stack } from "../../shared/ui/Stack.jsx";
import {
  McpConnectorItem,
  ConnectorOptionRadio,
  CheckingColumn,
  CloudConnectorIcon,
  PrivateConnectorIcon,
} from "./ConnectorDialogElements.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ConnectorStatusControl } from "./ConnectorStatusControl.jsx";

export function AvailableConnectorList({
  availableConnectors,
  setAvailableConnectorID,
  availableConnectorID,
  statusByConnectorID,
  recheckConnector,
  checkingByConnectorID,
}) {
  return (
    <Stack space="3" mb="6">
      {availableConnectors.map((availableConnector) => (
        <McpConnectorItem
          data-element-id="mcp-connector-item"
          data-element-key={availableConnector.id}
          onClick={() => setAvailableConnectorID(availableConnector.id)}
          borderWidth="2"
          selected={availableConnectorID === availableConnector.id}
          key={availableConnector.id}
        >
          <Column responsiveRow alignSm="start" gap="3">
            <ConnectorOptionRadio selected={availableConnectorID === availableConnector.id}>
              {availableConnectorID === availableConnector.id ? (
                <Box box="2" rounded="full" fill="white" />
              ) : null}
            </ConnectorOptionRadio>
            <CheckingColumn>
              <Stack grow>
                <Row gap="2" weight="semibold" tone="grayStrong">
                  {availableConnector.id === "MCP_CONNECTOR_TM_CLOUD" ? (
                    <CloudConnectorIcon />
                  ) : availableConnector.id === "MCP_CONNECTOR_PRIVATE" ? (
                    <PrivateConnectorIcon />
                  ) : null}
                  <span>{availableConnector.name}</span>
                </Row>
                {availableConnector.description ? (
                  <Box tone="gray" textSize="xs" mt="1">
                    {availableConnector.description}
                  </Box>
                ) : null}
              </Stack>
              {statusByConnectorID[availableConnector.id] ? (
                <Row gap="2" shrinkNone>
                  <ConnectorStatusControl
                    statusByConnectorID={statusByConnectorID}
                    availableConnector={availableConnector}
                    recheckConnector={recheckConnector}
                    checkingByConnectorID={checkingByConnectorID}
                  />
                </Row>
              ) : null}
            </CheckingColumn>
          </Column>
        </McpConnectorItem>
      ))}
    </Stack>
  );
}
