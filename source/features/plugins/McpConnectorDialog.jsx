import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { Trans } from "@lingui/react";
import { McpConnectionAuthentication } from "./McpConnectionAuthentication.jsx";
import { useMcpConnection } from "./useMcpConnection.js";
import { useState } from "react";
import { ConnectorDialog } from "./ConnectorDialog.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { AuthenticatingPleaseWaitRow } from "./AuthenticatingPleaseWaitRow.jsx";

export function McpConnectorDialog({ connectionID }) {
  const [isConnectorDialogOpen, setIsConnectorDialogOpen] = useState(false);
  const {
    connection,
    connectorName,
    authURL,
    clearAuthURL,
    isConnecting,
    isAuthenticating,
    connect,
    completeSignIn,
    selectConnector,
    disconnect,
  } = useMcpConnection({
    connectionID,
    onConnectorNeeded: () => setIsConnectorDialogOpen(true),
  });
  return (
    <>
      {connection ? (
        <Stack mt="4">
          {isAuthenticating ? (
            <AuthenticatingPleaseWaitRow>
              <LoadingSpinner />
              <span>
                <Trans id="7AVlR_" /* Authenticating, please wait... */ />
              </span>
            </AuthenticatingPleaseWaitRow>
          ) : null}
          <McpConnectionAuthentication
            connection={connection}
            isConnected={connection.status === "MCP_CONNECTED"}
            authURL={authURL}
            onAuthURLUsed={clearAuthURL}
            onAuthenticated={completeSignIn}
            onConnect={connect}
            disabled={isConnecting || isAuthenticating}
            connectorName={connectorName}
            onSelectConnector={() => {
              setIsConnectorDialogOpen(true);
            }}
            onDisconnect={disconnect}
          />
        </Stack>
      ) : null}
      <ConnectorDialog
        open={isConnectorDialogOpen}
        setOpen={setIsConnectorDialogOpen}
        onSelect={selectConnector}
        currentConnectorID={connection?.connectorID}
      />
    </>
  );
}
