import type { Translate } from "../../shared/types";
import { McpConnectorSetupForm } from "./McpConnectorSetupForm.tsx";
import { McpConnectorStatus } from "./McpConnectorStatus.tsx";
import { McpConnectorTypePicker } from "./McpConnectorTypePicker.tsx";
import { LocalMcpConnectorSteps } from "./LocalMcpConnectorSteps.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";

import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";

import { Stack } from "../../shared/ui/Stack.tsx";

import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { MonoBlock } from "./ui/MonoBlock.tsx";

import { CommandSnippetRow } from "./ui/CommandSnippetRow.tsx";

import {
  McpLocationRow,
  McpRemoteConnectorUrlSection,
  RecommendedConnectorTag,
} from "./McpConnectorSetupElements.tsx";
import type { Dispatch, MouseEvent, SetStateAction } from "react";

interface McpConnectorSetupProps {
  savedMCPConnectorDetails: any;
  buildConnectorCommand: (value: { connectorURL: string; authToken: string }) => string;
  isConnecting: boolean;
  connectToServer: (value: { connectorURL: string; authToken: string }) => void;
  lastConnectorChecked: boolean;
  connectorCheckError: string;
  lastCheckedTimeAgo: any;
  setSavedMCPConnectorDetails: (value: undefined) => void;
  setConnectorType: Dispatch<SetStateAction<string>>;
  setConnectorAuthToken: Dispatch<SetStateAction<string>>;
  setConnectionStatus: Dispatch<SetStateAction<string>>;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  stopPolling: () => void;
  onDoneClick: (event: MouseEvent<any>) => void;
  connectorType: string;
  translate: Translate;
  selectedConnectorType: boolean;
  setSelectedConnectorType: Dispatch<SetStateAction<boolean>>;
  selectConnectorType: any;
  checkConnectorURL: () => void;
  npxCommandWithPort: string;
  connectorURL: string;
  setConnectorURL: Dispatch<SetStateAction<string>>;
  connectorAuthToken: string;
  connectionStatus: string;
  saveAndConnect: (event: MouseEvent<any>) => void;
  errorMessage: string;
  npxCommand: string;
  checkedConnectorURL: string;
}

export function McpConnectorSetup({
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
  onDoneClick,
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
}: McpConnectorSetupProps) {
  return (
    <div>
      <Heading level={3} scale="xl" weight="semibold">
        <Trans id="8jseD1" /* Setup MCP Connector */ />
      </Heading>
      <Stack my="2" textSize="sm">
        <Trans
          id="FrJa45" /* MCP requires a server to run on. Please choose where you want to run this server. */
        />{" "}
        <TextLink
          data-element-id="mcp-setup-learn-more-link"
          variant="link"
          href="https://www.typingmind.com/mcp"
          target="_blank"
        >
          <Trans id="cer5ho" /* (Learn more) */ />
        </TextLink>
      </Stack>
      {savedMCPConnectorDetails ? (
        <McpRemoteConnectorUrlSection>
          <Stack space="2">
            <FieldLabel weight="semibold" scale="sm">
              {savedMCPConnectorDetails.lastSetupServerMode === "remote" ? (
                <Trans id="oDbxz7" /* MCP Remote Connector URL */ />
              ) : (
                <Trans id="vhvVOh" /* MCP Connector URL */ />
              )}
            </FieldLabel>
            <MonoBlock>{savedMCPConnectorDetails.url}</MonoBlock>
          </Stack>
          {savedMCPConnectorDetails.lastSetupServerMode === "local" ? (
            <Stack space="2">
              <FieldLabel weight="semibold" scale="sm">
                <Trans id="s6wXWY" /* Last Setup Command */ />
              </FieldLabel>
              <CommandSnippetRow>
                <Text truncate ps="2">
                  {buildConnectorCommand({
                    connectorURL: savedMCPConnectorDetails.url,
                    authToken: savedMCPConnectorDetails.token,
                  })}
                </Text>
                <CopyContentButton
                  content={buildConnectorCommand({
                    connectorURL: savedMCPConnectorDetails.url,
                    authToken: savedMCPConnectorDetails.token,
                  })}
                />
              </CommandSnippetRow>
            </Stack>
          ) : savedMCPConnectorDetails.lastSetupServerMode === "remote" ? (
            <Stack space="2">
              <FieldLabel weight="semibold" scale="sm">
                <Trans id="yNsVqk" /* Authentication Token */ />
              </FieldLabel>
              <MonoBlock>{savedMCPConnectorDetails.token}</MonoBlock>
            </Stack>
          ) : null}
          <McpConnectorStatus
            isConnecting={isConnecting}
            connectToServer={connectToServer}
            savedMCPConnectorDetails={savedMCPConnectorDetails}
            lastConnectorChecked={lastConnectorChecked}
            connectorCheckError={connectorCheckError}
            lastCheckedTimeAgo={lastCheckedTimeAgo}
          />
          <SplitRow gap="2">
            <ConfirmationButton
              data-element-id="mcp-setup-reset-button"
              confirmText={() => (
                <Text tone="error" underlineOnHover weight="semibold">
                  <Trans id="2LzVdb" /* Delete and re-setup MCP Connector? */ />
                </Text>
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
              <Text tone="error" weight="semibold" underlineOnHover>
                <Trans id="U_put-" /* Change Connector */ />
              </Text>
            </ConfirmationButton>
            <ThemedButton
              data-element-id="mcp-setup-done-button"
              onClick={onDoneClick}
              theme="slate"
            >
              <Trans id="DPfwMq" /* Done */ />
            </ThemedButton>
          </SplitRow>
        </McpRemoteConnectorUrlSection>
      ) : (
        <div>
          <McpLocationRow>
            <Stack weight="semibold" textSize="sm" mb="2">
              <Trans id="Xg-9kK" /* Select where to run MCP servers */ />
            </Stack>
            {connectorType ? (
              <RecommendedConnectorTag>
                {connectorType === "local"
                  ? translate({
                      id: "d5zxa4" /* Local */,
                    })
                  : translate({
                      id: "qlAIQ1" /* Remote */,
                    })}
              </RecommendedConnectorTag>
            ) : null}
          </McpLocationRow>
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
