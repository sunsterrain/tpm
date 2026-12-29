import { Button } from "../../shared/ui/Button.tsx";

import { Trans } from "@lingui/react";

import type { MouseEventHandler } from "react";

interface McpAuthenticationRequiredProps {
  authURL: string | null;
  isConnected: boolean;
  onViaTextClicked: MouseEventHandler<HTMLButtonElement>;
  viaLabel: string;
  via: string | null | undefined;
}

export function McpAuthenticationRequired({
  authURL,
  isConnected,
  onViaTextClicked,
  viaLabel,
  via,
}: McpAuthenticationRequiredProps) {
  return (
    <div className="flex-1">
      {authURL ? (
        <div className="text-sm">
          <p className="text-yellow-900 dark:text-yellow-200 font-medium">
            <Trans id="Authentication Required" />
          </p>
          <p className="text-yellow-800 dark:text-yellow-200 text-xs mt-1">
            <Trans id="This connection requires OAuth authentication." />
          </p>
        </div>
      ) : isConnected ? null : (
        <div className="text-sm">
          <p className="text-slate-700 dark:text-slate-200 font-medium">
            {onViaTextClicked ? (
              <Trans
                id="Connection Required via <0>{viaLabel}</0>"
                values={{
                  viaLabel,
                }}
                components={{
                  0: (
                    <Button
                      className="text-blue-600 dark:text-blue-400 font-medium cursor-pointer underline hover:text-blue-800 dark:hover:text-blue-200"
                      data-element-id="mcp-connection-connector-button"
                      onClick={onViaTextClicked}
                    />
                  ),
                }}
              />
            ) : via ? (
              <Trans
                id="Connection Required via <0>{via}</0>"
                values={{
                  via,
                }}
                components={{
                  0: <span className="text-slate-700 dark:text-slate-200 font-medium" />,
                }}
              />
            ) : (
              <Trans id="Connection Required" />
            )}
          </p>
          <p className="text-slate-700 dark:text-slate-200 text-xs mt-1">
            <Trans id="Connect to discover available tools." />
          </p>
        </div>
      )}
    </div>
  );
}
