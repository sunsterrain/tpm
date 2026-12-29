import { IconButton } from "../../shared/ui/IconButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

import { Trans } from "@lingui/react";

import { i18n } from "@lingui/core";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";

import type { MouseEvent, MouseEventHandler } from "react";

interface RefreshConnectorButtonProps {
  isChecking: boolean;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

function RefreshConnectorButton({ isChecking, onClick }: RefreshConnectorButtonProps) {
  return (
    <IconButton
      className={`rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors text-gray-400 focus:ring-gray-500 hover:text-gray-600 dark:hover:text-gray-300 ${isChecking ? "cursor-not-allowed" : ""} ${isChecking ? "opacity-50" : ""}`}
      padding="icon"
      data-element-id="mcp-connector-refresh-button"
      onClick={onClick}
      disabled={isChecking}
      title={i18n._("Refresh status")}
    >
      <RefreshIcon className={`w-3 h-3 ${isChecking ? "animate-spin" : ""}`} />
    </IconButton>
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
        <span className="text-gray-600 dark:text-gray-400 text-xs">
          <Trans id="Checking..." />
        </span>
      </>
    );
  if (statusByConnectorID[availableConnector.id] === "ready")
    return (
      <>
        <RefreshConnectorButton
          isChecking={checkingByConnectorID[availableConnector.id]}
          onClick={(event) => recheckConnector(event, availableConnector)}
        />
        <div className="h-3 w-3 rounded-full bg-green-500" />
        <span className="text-xs text-green-600 dark:text-green-400 font-medium">
          <Trans id="Online" />
        </span>
      </>
    );
  if (statusByConnectorID[availableConnector.id] === "not-ready")
    return (
      <>
        <RefreshConnectorButton
          isChecking={checkingByConnectorID[availableConnector.id]}
          onClick={(event) => recheckConnector(event, availableConnector)}
        />
        <div className="h-3 w-3 rounded-full bg-gray-400" />
        <span className="text-xs text-yellow-600 dark:text-yellow-400 font-medium">
          <Trans id="Setup Required" />
        </span>
      </>
    );
  return null;
}
