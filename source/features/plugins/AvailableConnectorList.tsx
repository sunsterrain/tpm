import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps, Dispatch, MouseEvent, SetStateAction } from "react";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { CloudIcon } from "../../shared/icons/libraryIcons.ts";
import { DisconnectedPlugIcon } from "../../shared/icons/DisconnectedPlugIcon.tsx";

import { ConnectorStatusControl } from "./ConnectorStatusControl.tsx";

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
    <div className="space-y-3 mb-6">
      {availableConnectors.map((availableConnector) => (
        <McpConnectorItem
          data-element-id="mcp-connector-item"
          data-element-key={availableConnector.id}
          onClick={() => setAvailableConnectorID(availableConnector.id)}
          className="border-2"
          selected={availableConnectorID === availableConnector.id}
          key={availableConnector.id}
        >
          <div className="flex flex-col sm:flex-row sm:items-start gap-3">
            <ConnectorOptionRadio selected={availableConnectorID === availableConnector.id}>
              {availableConnectorID === availableConnector.id ? (
                <div className="h-2 w-2 rounded-full bg-white" />
              ) : null}
            </ConnectorOptionRadio>
            <div className="flex flex-col flex-1 sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
                  {availableConnector.id === "MCP_CONNECTOR_TM_CLOUD" ? (
                    <CloudIcon className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  ) : availableConnector.id === "MCP_CONNECTOR_PRIVATE" ? (
                    <DisconnectedPlugIcon className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                  ) : null}
                  <span>{availableConnector.name}</span>
                </div>
                {availableConnector.description ? (
                  <div className="text-gray-600 dark:text-gray-400 text-xs mt-1">
                    {availableConnector.description}
                  </div>
                ) : null}
              </div>
              {statusByConnectorID[availableConnector.id] ? (
                <div className="flex items-center gap-2 flex-shrink-0">
                  <ConnectorStatusControl
                    statusByConnectorID={statusByConnectorID}
                    availableConnector={availableConnector}
                    recheckConnector={recheckConnector}
                    checkingByConnectorID={checkingByConnectorID}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </McpConnectorItem>
      ))}
    </div>
  );
}

function McpConnectorItem({
  selected,
  ...props
}: Omit<ButtonProps, "selected"> & { selected: boolean }) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        `rounded-lg w-full transition-all text-start p-4 ${
          selected
            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
            : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
        }`,
        props.className,
      )}
    />
  );
}

function ConnectorOptionRadio({
  selected,
  ...props
}: Omit<ComponentProps<"div">, "selected"> & { selected: boolean }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full mt-0.5 flex-shrink-0 h-5 w-5 border-2 ${selected ? "border-blue-500 bg-blue-500" : "border-gray-400 dark:border-gray-500"}`}
      {...props}
    />
  );
}
