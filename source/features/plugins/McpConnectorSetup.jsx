import { McpConnectorSetupForm } from "./McpConnectorSetupForm.jsx";
import { McpConnectorStatus } from "./McpConnectorStatus.jsx";
import { McpConnectorTypePicker } from "./McpConnectorTypePicker.jsx";
import { LocalMcpConnectorSteps } from "./LocalMcpConnectorSteps.jsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";

import { CopyContentButton } from "../../shared/ui/CopyContentButton.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";

import { Stack } from "../../shared/ui/Stack.jsx";

import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { MonoBlock } from "./ui/MonoBlock.jsx";

import { CommandSnippetRow } from "./ui/CommandSnippetRow.jsx";

import {
  McpLocationRow,
  McpRemoteConnectorUrlSection,
  RecommendedConnectorTag,
} from "./McpConnectorSetupElements.jsx";

export function McpConnectorSetup({
  savedMCPConnectorDetails,
  handleConnectorURLAuthToken,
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
}) {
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
                  {handleConnectorURLAuthToken({
                    connectorURL: savedMCPConnectorDetails.url,
                    authToken: savedMCPConnectorDetails.token,
                  })}
                </Text>
                <CopyContentButton
                  content={handleConnectorURLAuthToken({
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
