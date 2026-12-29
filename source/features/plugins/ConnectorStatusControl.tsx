import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { ConnectorToolButton } from "./ui/ConnectorToolButton.tsx";
import { i18n } from "@lingui/core";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { OnlineText } from "./ConnectorDialogElements.tsx";
import { SetupRequiredText } from "./ConnectorDialogElements.tsx";
import type { MouseEvent, MouseEventHandler } from "react";

interface RefreshConnectorButtonProps {
  isChecking: boolean;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

function RefreshConnectorButton({ isChecking, onClick }: RefreshConnectorButtonProps) {
  return (
    <ConnectorToolButton
      data-element-id="mcp-connector-refresh-button"
      onClick={onClick}
      disabled={isChecking}
      cursor={isChecking ? "notAllowed" : undefined}
      opacity={isChecking ? "half" : undefined}
      className="hover:text-gray-600 dark:hover:text-gray-300"
      title={i18n._({ id: "pTGa_J" /* Refresh status */ })}
    >
      <RefreshIcon size="3" animate={isChecking ? "spin" : undefined} />
    </ConnectorToolButton>
  );
}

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
