import { Trans } from "@lingui/react";
import { CommandSnippetRow } from "./ui/CommandSnippetRow.tsx";

import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { StatusMessageRow } from "./ui/StatusMessageRow.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

import { GreenCheckIcon } from "./ui/GreenCheckIcon.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import type { MouseEvent } from "react";

interface LocalMcpConnectorStepsProps {
  npxCommand: string;
  connectionStatus: string;
  checkedConnectorURL: string;
  errorMessage: string;
  connectorType: string;
  selectConnectorType: (selectedType: string) => void;
  saveAndConnect: (event: MouseEvent<any>) => void;
}

export function LocalMcpConnectorSteps({
  npxCommand,
  connectionStatus,
  checkedConnectorURL,
  errorMessage,
  connectorType,
  selectConnectorType,
  saveAndConnect,
}: LocalMcpConnectorStepsProps) {
  return (
    <div className="mt-4">
      <label className="font-semibold text-sm">
        <span>
          <Trans id="Run this command on your device:" />
        </span>{" "}
        <a
          data-element-id="mcp-setup-local-help-link"
          className="hover:underline text-blue-500"
          href="https://www.typingmind.com/mcp"
          target="_blank"
        >
          <Trans id="(Need help?)" />
        </a>
      </label>
      <div className="my-1 text-gray-500 text-xs">
        <Trans id="System requirements: NodeJS 18+" />
      </div>
      <CommandSnippetRow>
        <span className="truncate ps-2">{npxCommand}</span>
        <CopyContentButton content={npxCommand} />
      </CommandSnippetRow>
      <div className="text-xs text-gray-500">
        <Trans
          id={
            'Make sure to run this on the same device as you are running TypingMind. The connection will be made via the "localhost" hostname. NodeJS is required to run the server.'
          }
        />
      </div>
      {connectionStatus === "waiting" ? (
        <StatusMessageRow>
          <LoadingSpinner />{" "}
          <span className="text-orange-500">
            <Trans id="Waiting for server to start..." />
          </span>
        </StatusMessageRow>
      ) : null}
      {connectionStatus === "connected" ? (
        <div className="my-4 space-y-1">
          <div className="flex items-center justify-start gap-2 text-base font-medium text-green-500">
            <GreenCheckIcon />{" "}
            <span>
              <Trans id="Server ready!" />
            </span>
          </div>
          <div className="p-2 rounded-md text-xs bg-gray-100 font-mono dark:bg-slate-700">
            {checkedConnectorURL}
          </div>
        </div>
      ) : null}
      {connectionStatus === "error" ? (
        <StatusMessageRow className="text-red-500">
          <span>
            <Trans
              id="Error connecting to server: {errorMessage}"
              values={{
                errorMessage,
              }}
            />
          </span>
        </StatusMessageRow>
      ) : null}
      <div className="text-sm font-semibold mt-2">
        <Trans id="Note: You must keep the server running in the background in order to use MCP." />
      </div>
      <div className="flex justify-between items-center mt-4 gap-2">
        {connectorType !== "" ? (
          <ThemedButton
            data-element-id="mcp-setup-back-button"
            onClick={() => {
              selectConnectorType("");
            }}
            theme="slate"
          >
            <Trans id="Back" />
          </ThemedButton>
        ) : null}
        {connectionStatus === "connected" ? (
          <ThemedButton
            data-element-id="mcp-setup-get-started-button"
            onClick={saveAndConnect}
            className="w-full"
          >
            <span>→</span>
            <span>
              <Trans id="Get started" />
            </span>
          </ThemedButton>
        ) : null}
      </div>
    </div>
  );
}
