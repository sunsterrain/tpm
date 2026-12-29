import { Stack } from "../../shared/ui/Stack.tsx";
import {
  McpConnectorItem,
  ConnectorOptionRadio,
  CheckingColumn,
  CloudConnectorIcon,
  PrivateConnectorIcon,
} from "./ConnectorDialogElements.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ConnectorStatusControl } from "./ConnectorStatusControl.tsx";
import type { Dispatch, MouseEvent, SetStateAction } from "react";

interface AvailableConnectorListProps {
  availableConnectors: {
    id: string;
    name: string;
    description: string;
    fetchFn: typeof fetch;
    getReadyStatus: () => Promise<any>;
  }[];
  setAvailableConnectorID: Dispatch<SetStateAction<string | null>>;
  availableConnectorID: string | null;
  statusByConnectorID: Record<string, any>;
  recheckConnector: (
    event: MouseEvent<HTMLButtonElement>,
    availableConnector: {
      id: string;
      name: string;
      description: string;
      fetchFn: typeof fetch;
      getReadyStatus: () => Promise<any>;
    },
  ) => void;
  checkingByConnectorID: Record<string, any>;
}

export function AvailableConnectorList({
  availableConnectors,
  setAvailableConnectorID,
  availableConnectorID,
  statusByConnectorID,
  recheckConnector,
  checkingByConnectorID,
}: AvailableConnectorListProps) {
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
