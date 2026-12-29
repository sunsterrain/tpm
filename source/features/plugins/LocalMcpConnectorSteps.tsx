import { Stack } from "../../shared/ui/Stack.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Trans } from "@lingui/react";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { CommandSnippetRow } from "./ui/CommandSnippetRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { StatusMessageRow } from "./ui/StatusMessageRow.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ServerReadyRow, ConnectorUrlBox } from "./McpConnectorSetupElements.tsx";
import { GreenCheckIcon } from "./ui/GreenCheckIcon.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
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
    <Stack mt="4">
      <FieldLabel weight="semibold" scale="sm">
        <span>
          <Trans id="jpbjlQ" /* Run this command on your device: */ />
        </span>{" "}
        <TextLink
          data-element-id="mcp-setup-local-help-link"
          variant="link"
          href="https://www.typingmind.com/mcp"
          target="_blank"
        >
          <Trans id="iOB_aF" /* (Need help?) */ />
        </TextLink>
      </FieldLabel>
      <Stack my="1" tone="captionGray" textSize="xs">
        <Trans id="JrVd8v" /* System requirements: NodeJS 18+ */ />
      </Stack>
      <CommandSnippetRow>
        <Text truncate ps="2">
          {npxCommand}
        </Text>
        <CopyContentButton content={npxCommand} />
      </CommandSnippetRow>
      <Text as="div" scale="xs" tone="captionGray">
        <Trans
          id="oBPgv1" /* Make sure to run this on the same device as you are running TypingMind. The connection wil... */
        />
      </Text>
      {connectionStatus === "waiting" ? (
        <StatusMessageRow>
          <LoadingSpinner />{" "}
          <Text tone="warning">
            <Trans id="dLkENx" /* Waiting for server to start... */ />
          </Text>
        </StatusMessageRow>
      ) : null}
      {connectionStatus === "connected" ? (
        <Stack my="4" space="1">
          <ServerReadyRow>
            <GreenCheckIcon />{" "}
            <span>
              <Trans id="fdmJ32" /* Server ready! */ />
            </span>
          </ServerReadyRow>
          <ConnectorUrlBox>{checkedConnectorURL}</ConnectorUrlBox>
        </Stack>
      ) : null}
      {connectionStatus === "error" ? (
        <StatusMessageRow tone="error">
          <span>
            <Trans
              id="woJuuO"
              /* Error connecting to server: {errorMessage} */ values={{
                errorMessage,
              }}
            />
          </span>
        </StatusMessageRow>
      ) : null}
      <Stack textSize="sm" weight="semibold" mt="2">
        <Trans
          id="XVvkuS" /* Note: You must keep the server running in the background in order to use MCP. */
        />
      </Stack>
      <SplitRow mt="4" gap="2">
        {connectorType !== "" ? (
          <ThemedButton
            data-element-id="mcp-setup-back-button"
            onClick={() => {
              selectConnectorType("");
            }}
            theme="slate"
          >
            <Trans id="iH8pgl" /* Back */ />
          </ThemedButton>
        ) : null}
        {connectionStatus === "connected" ? (
          <ThemedButton
            data-element-id="mcp-setup-get-started-button"
            onClick={saveAndConnect}
            fullWidth
          >
            <span>→</span>
            <span>
              <Trans id="ZDIydz" /* Get started */ />
            </span>
          </ThemedButton>
        ) : null}
      </SplitRow>
    </Stack>
  );
}
