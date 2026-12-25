import { Stack } from "../../shared/ui/Stack.jsx";
import {
  McpConnectorItem,
  ConnectorOptionRadio,
  CheckingColumn,
  CloudConnectorIcon,
  PrivateConnectorIcon,
} from "./ConnectorDialogElements.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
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
          className={joinClassNames(
            "border-2",
            availableConnectorID === availableConnector.id
              ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
              : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600",
          )}
          key={availableConnector.id}
        >
          <Column responsiveRow className="sm:items-start" gap="3">
            <ConnectorOptionRadio
              className={
                availableConnectorID === availableConnector.id
                  ? "border-blue-500 bg-blue-500"
                  : "border-gray-400 dark:border-gray-500"
              }
            >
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
