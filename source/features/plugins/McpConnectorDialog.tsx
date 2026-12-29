import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Trans } from "@lingui/react";
import { McpConnectionAuthentication } from "./McpConnectionAuthentication.tsx";
import { useMcpConnection } from "./useMcpConnection.ts";
import { useState } from "react";
import { ConnectorDialog } from "./ConnectorDialog.tsx";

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
        <div className="mt-4">
          {isAuthenticating ? (
            <div className="flex items-center justify-end gap-2 text-sm text-slate-500 dark:text-slate-400 mb-2">
              <LoadingSpinner />
              <span>
                <Trans id="Authenticating, please wait..." />
              </span>
            </div>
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
        </div>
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
