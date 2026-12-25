import { Stack } from "../../shared/ui/Stack.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { Trans } from "@lingui/react";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { CommandSnippetRow } from "./ui/CommandSnippetRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.jsx";
import { StatusMessageRow } from "./ui/StatusMessageRow.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ServerReadyRow, ConnectorUrlBox } from "./McpConnectorSetupElements.jsx";
import { GreenCheckIcon } from "./ui/GreenCheckIcon.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";

export function LocalMcpConnectorSteps({
  npxCommand,
  connectionStatus,
  checkedConnectorURL,
  errorMessage,
  connectorType,
  selectConnectorType,
  saveAndConnect,
}) {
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
          <span className="text-orange-500">
            <Trans id="dLkENx" /* Waiting for server to start... */ />
          </span>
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
