import type { Translate } from "../../shared/types";

import { Trans } from "@lingui/react";
import { CommandSnippetRow } from "./ui/CommandSnippetRow.tsx";

import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { StatusMessageRow } from "./ui/StatusMessageRow.tsx";
import { GreenCheckIcon } from "./ui/GreenCheckIcon.tsx";
import type { Dispatch, MouseEvent, SetStateAction } from "react";

interface McpConnectorSetupFormProps {
  checkConnectorURL: () => void;
  npxCommandWithPort: string;
  translate: Translate;
  connectorURL: string;
  setConnectorURL: Dispatch<SetStateAction<string>>;
  connectorAuthToken: string;
  setConnectorAuthToken: Dispatch<SetStateAction<string>>;
  connectorType: string;
  selectConnectorType: (selectedType: string) => void;
  connectionStatus: string;
  saveAndConnect: (event: MouseEvent<any>) => void;
  errorMessage: string;
}

export function McpConnectorSetupForm({
  checkConnectorURL,
  npxCommandWithPort,
  translate,
  connectorURL,
  setConnectorURL,
  connectorAuthToken,
  setConnectorAuthToken,
  connectorType,
  selectConnectorType,
  connectionStatus,
  saveAndConnect,
  errorMessage,
}: McpConnectorSetupFormProps) {
  return (
    <form
      data-element-id="mcp-setup-remote-form"
      onSubmit={(event) => {
        event.preventDefault();
        checkConnectorURL();
      }}
      className="mt-4 space-y-4"
    >
      <div>
        <label className="font-semibold text-sm">
          <span>
            <Trans id="Run this command on your remote server:" />
          </span>{" "}
          <a
            data-element-id="mcp-setup-remote-help-link"
            className="hover:underline text-blue-500"
            href="https://www.typingmind.com/mcp"
            target="_blank"
          >
            <Trans id="(Need help?)" />
          </a>
        </label>
        <div className="my-1 text-gray-500 text-sm">
          <Trans
            id={
              'System requirements: NodeJS 18+. Change the "PORT" and "auth-token" to your own value. Make sure the server is reachable from the port you have set.'
            }
          />
        </div>
        <CommandSnippetRow>
          <span className="truncate ps-2">{npxCommandWithPort}</span>
          <CopyContentButton content={npxCommandWithPort} />
        </CommandSnippetRow>
      </div>
      <div className="space-y-1">
        <label className="font-semibold text-sm">
          <Trans id="Enter your server URL:" />
        </label>
        <div>
          <StyledTextInput
            data-element-id="mcp-setup-remote-url-input"
            placeholder={translate("http://mcp.yourcompany.com:8080")}
            value={connectorURL}
            onChange={(event) => setConnectorURL(event.target.value)}
          />
        </div>
      </div>
      <div className="space-y-1">
        <label className="font-semibold text-sm">
          <Trans id="Authentication Token:" />
        </label>
        <div>
          <StyledTextInput
            data-element-id="mcp-setup-remote-token-input"
            placeholder="xxxxxxxxxxxxxxxxxxxxxxx"
            value={connectorAuthToken}
            onChange={(event) => setConnectorAuthToken(event.target.value)}
          />
        </div>
      </div>
      <div className="flex justify-between items-center gap-2">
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
        {connectionStatus === "waiting" ? (
          <div className="flex items-center justify-start gap-2 text-sm">
            <LoadingSpinner />{" "}
            <span>
              <Trans id="Connecting to server..." />
            </span>
          </div>
        ) : (
          <div />
        )}
        <ThemedButton
          data-element-id="mcp-setup-remote-connect-button"
          disabled={connectionStatus === "waiting"}
          type="submit"
        >
          <Trans id="Connect" />
        </ThemedButton>
      </div>
      {connectionStatus === "connected" && (
        <div>
          <StatusMessageRow>
            <GreenCheckIcon />{" "}
            <span>
              <Trans id="Connected to remote server!" />
            </span>
          </StatusMessageRow>
          <div className="mt-4">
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
          </div>
        </div>
      )}
      {connectionStatus === "error" && (
        <StatusMessageRow className="text-red-500">
          <span>
            <Trans
              id="Error: {errorMessage}"
              values={{
                errorMessage,
              }}
            />
          </span>
        </StatusMessageRow>
      )}
    </form>
  );
}
