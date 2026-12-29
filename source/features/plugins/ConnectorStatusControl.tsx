import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { RefreshConnectorButton } from "./RefreshConnectorButton.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { OnlineText } from "./ConnectorDialogElements.tsx";
import { SetupRequiredText } from "./ConnectorDialogElements.tsx";
import type { MouseEvent } from "react";

interface ConnectorStatusControlProps {
  statusByConnectorID: Record<string, any>;
  availableConnector: {
    id: string;
    name: string;
    description: string;
    fetchFn: typeof fetch;
    getReadyStatus: () => Promise<any>;
  };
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

export function ConnectorStatusControl({
  statusByConnectorID,
  availableConnector,
  recheckConnector,
  checkingByConnectorID,
}: ConnectorStatusControlProps) {
  if (statusByConnectorID[availableConnector.id] === "checking")
    return (
      <>
        <LoadingSpinner className="w-3 h-3 text-gray-400" />
        <Text tone="gray" scale="xs">
          <Trans id="pWT04I" /* Checking... */ />
        </Text>
      </>
    );
  if (statusByConnectorID[availableConnector.id] === "ready")
    return (
      <>
        <RefreshConnectorButton
          isChecking={checkingByConnectorID[availableConnector.id]}
          onClick={(event) => recheckConnector(event, availableConnector)}
        />
        <Box box="3" rounded="full" fill="green" />
        <OnlineText>
          <Trans id="oXOSPE" /* Online */ />
        </OnlineText>
      </>
    );
  if (statusByConnectorID[availableConnector.id] === "not-ready")
    return (
      <>
        <RefreshConnectorButton
          isChecking={checkingByConnectorID[availableConnector.id]}
          onClick={(event) => recheckConnector(event, availableConnector)}
        />
        <Box box="3" rounded="full" className="bg-gray-400" />
        <SetupRequiredText>
          <Trans id="rrvhQC" /* Setup Required */ />
        </SetupRequiredText>
      </>
    );
  return null;
}
