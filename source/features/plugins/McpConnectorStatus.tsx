import { Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

interface McpConnectorStatusProps {
  isConnecting: boolean;
  connectToServer: (value: { connectorURL: string; authToken: string }) => void;
  savedMCPConnectorDetails: any;
  lastConnectorChecked: boolean;
  connectorCheckError: string;
  lastCheckedTimeAgo: any;
}

export function McpConnectorStatus({
  isConnecting,
  connectToServer,
  savedMCPConnectorDetails,
  lastConnectorChecked,
  connectorCheckError,
  lastCheckedTimeAgo,
}: McpConnectorStatusProps) {
  return (
    <div className={""}>
      <label className="font-semibold text-sm flex items-center justify-start gap-2">
        <span>
          <Trans id="Status" />
        </span>
        <LinkButton
          data-element-id="mcp-setup-status-check-button"
          onClick={async () => {
            if (!isConnecting) {
              connectToServer({
                connectorURL: savedMCPConnectorDetails.url,
                authToken: savedMCPConnectorDetails.token,
              });
            }
          }}
          className="font-semibold p-2"
        >
          <Trans id="Click to check" />
        </LinkButton>
      </label>
      <div className="flex items-center justify-start gap-2">
        {isConnecting ? (
          <LoadingSpinner />
        ) : lastConnectorChecked ? (
          connectorCheckError ? (
            <div className="font-semibold text-red-500">
              <Trans
                id="Error: {connectorCheckError}"
                values={{
                  connectorCheckError,
                }}
              />
            </div>
          ) : (
            <div className="font-semibold text-green-500">
              <Trans id="Ready" />{" "}
              {lastConnectorChecked ? (
                <span className="text-gray-500 text-xs font-normal">
                  <Trans
                    id="(Last checked: {lastCheckedTimeAgo})"
                    values={{
                      lastCheckedTimeAgo,
                    }}
                  />
                </span>
              ) : null}
            </div>
          )
        ) : null}
      </div>
    </div>
  );
}
