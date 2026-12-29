import { McpConnectorSetupForm } from "./McpConnectorSetupForm.tsx";
import { McpConnectorStatus } from "./McpConnectorStatus.tsx";
import { McpConnectorTypePicker } from "./McpConnectorTypePicker.tsx";
import { LocalMcpConnectorSteps } from "./LocalMcpConnectorSteps.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { Trans } from "@lingui/react";
import { MonoBlock } from "./ui/MonoBlock.tsx";
import { CommandSnippetRow } from "./ui/CommandSnippetRow.tsx";
import type { MouseEvent } from "react";
import { useMcpConnectorSetup, buildConnectorCommand } from "./useMcpConnectorSetup.ts";

export function McpSetupPanel(props: { onDoneClick: (event: MouseEvent<any>) => void }) {
  const { onDoneClick } = props;
  const {
    savedMCPConnectorDetails,
    buildConnectorCommand,
    isConnecting,
    connectToServer,
    lastConnectorChecked,
    connectorCheckError,
    lastCheckedTimeAgo,
    setSavedMCPConnectorDetails,
    setConnectorType,
    setConnectorAuthToken,
    setConnectionStatus,
    setErrorMessage,
    stopPolling,
    connectorType,
    translate,
    selectedConnectorType,
    setSelectedConnectorType,
    selectConnectorType,
    checkConnectorURL,
    npxCommandWithPort,
    connectorURL,
    setConnectorURL,
    connectorAuthToken,
    connectionStatus,
    saveAndConnect,
    errorMessage,
    npxCommand,
    checkedConnectorURL,
  } = useMcpConnectorSetup();

  return (
    <div>
      <h3 className="text-xl font-semibold">
        <Trans id="Setup MCP Connector" />
      </h3>
      <div className="my-2 text-sm">
        <Trans id="MCP requires a server to run on. Please choose where you want to run this server." />{" "}
        <a
          data-element-id="mcp-setup-learn-more-link"
          className="hover:underline text-blue-500"
          href="https://www.typingmind.com/mcp"
          target="_blank"
        >
          <Trans id="(Learn more)" />
        </a>
      </div>
      {savedMCPConnectorDetails ? (
        <div className="space-y-4 mt-4 border-t border-gray-200 pt-4 dark:border-slate-700">
          <div className="space-y-2">
            <label className="font-semibold text-sm">
              {savedMCPConnectorDetails.lastSetupServerMode === "remote" ? (
                <Trans id="MCP Remote Connector URL" />
              ) : (
                <Trans id="MCP Connector URL" />
              )}
            </label>
            <MonoBlock>{savedMCPConnectorDetails.url}</MonoBlock>
          </div>
          {savedMCPConnectorDetails.lastSetupServerMode === "local" ? (
            <div className="space-y-2">
              <label className="font-semibold text-sm">
                <Trans id="Last Setup Command" />
              </label>
              <CommandSnippetRow>
                <span className="truncate ps-2">
                  {buildConnectorCommand({
                    connectorURL: savedMCPConnectorDetails.url,
                    authToken: savedMCPConnectorDetails.token,
                  })}
                </span>
                <CopyContentButton
                  content={buildConnectorCommand({
                    connectorURL: savedMCPConnectorDetails.url,
                    authToken: savedMCPConnectorDetails.token,
                  })}
                />
              </CommandSnippetRow>
            </div>
          ) : savedMCPConnectorDetails.lastSetupServerMode === "remote" ? (
            <div className="space-y-2">
              <label className="font-semibold text-sm">
                <Trans id="Authentication Token" />
              </label>
              <MonoBlock>{savedMCPConnectorDetails.token}</MonoBlock>
            </div>
          ) : null}
          <McpConnectorStatus
            isConnecting={isConnecting}
            connectToServer={connectToServer}
            savedMCPConnectorDetails={savedMCPConnectorDetails}
            lastConnectorChecked={lastConnectorChecked}
            connectorCheckError={connectorCheckError}
            lastCheckedTimeAgo={lastCheckedTimeAgo}
          />
          <div className="flex justify-between items-center gap-2">
            <ConfirmationButton
              data-element-id="mcp-setup-reset-button"
              confirmText={() => (
                <span className="text-red-500 hover:underline font-semibold">
                  <Trans id="Delete and re-setup MCP Connector?" />
                </span>
              )}
              onConfirmed={() => {
                setSavedMCPConnectorDetails(undefined);
                setConnectorType("");
                setConnectorAuthToken("");
                setConnectionStatus("waiting");
                setErrorMessage("");
                stopPolling();
              }}
            >
              <span className="text-red-500 font-semibold hover:underline">
                <Trans id="Change Connector" />
              </span>
            </ConfirmationButton>
            <ThemedButton
              data-element-id="mcp-setup-done-button"
              onClick={onDoneClick}
              theme="slate"
            >
              <Trans id="Done" />
            </ThemedButton>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-baseline justify-start gap-2">
            <div className="font-semibold text-sm mb-2">
              <Trans id="Select where to run MCP servers" />
            </div>
            {connectorType ? (
              <div className="bg-blue-500 px-3 py-1 rounded-lg text-white">
                {connectorType === "local" ? translate("Local") : translate("Remote")}
              </div>
            ) : null}
          </div>
          {connectorType === "" ? (
            <McpConnectorTypePicker
              translate={translate}
              selectedConnectorType={selectedConnectorType}
              setSelectedConnectorType={setSelectedConnectorType}
              selectConnectorType={selectConnectorType}
            />
          ) : null}
          {connectorType === "remote" ? (
            <McpConnectorSetupForm
              checkConnectorURL={checkConnectorURL}
              npxCommandWithPort={npxCommandWithPort}
              translate={translate}
              connectorURL={connectorURL}
              setConnectorURL={setConnectorURL}
              connectorAuthToken={connectorAuthToken}
              setConnectorAuthToken={setConnectorAuthToken}
              connectorType={connectorType}
              selectConnectorType={selectConnectorType}
              connectionStatus={connectionStatus}
              saveAndConnect={saveAndConnect}
              errorMessage={errorMessage}
            />
          ) : connectorType === "local" ? (
            <LocalMcpConnectorSteps
              npxCommand={npxCommand}
              connectionStatus={connectionStatus}
              checkedConnectorURL={checkedConnectorURL}
              errorMessage={errorMessage}
              connectorType={connectorType}
              selectConnectorType={selectConnectorType}
              saveAndConnect={saveAndConnect}
            />
          ) : null}
        </div>
      )}
    </div>
  );
}
