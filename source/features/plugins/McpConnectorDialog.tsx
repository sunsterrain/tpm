import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Trans } from "@lingui/react";
import { McpConnectionAuthentication } from "./McpConnectionAuthentication.tsx";
import { useMcpConnection } from "./useMcpConnection.ts";
import { useState } from "react";
import { ConnectorDialog } from "./ConnectorDialog.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

function AuthenticatingPleaseWaitRow(props: ComponentProps<typeof Row>) {
  return <Row justify="end" gap="2" textSize="sm" tone="soft" mb="2" {...props} />;
}

export function McpConnectorDialog({ connectionID }: { connectionID: string }) {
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
