import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { RefreshConnectorButton } from "./RefreshConnectorButton.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { OnlineText } from "./ConnectorDialogElements.jsx";
import { SetupRequiredText } from "./ConnectorDialogElements.jsx";

export function ConnectorStatusControl({
  statusByConnectorID,
  availableConnector,
  recheckConnector,
  checkingByConnectorID,
}) {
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
