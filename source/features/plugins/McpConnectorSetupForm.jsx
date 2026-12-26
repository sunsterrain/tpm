import { Stack } from "../../shared/ui/Stack.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { Trans } from "@lingui/react";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { CommandSnippetRow } from "./ui/CommandSnippetRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { StatusMessageRow } from "./ui/StatusMessageRow.jsx";
import { GreenCheckIcon } from "./ui/GreenCheckIcon.jsx";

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
}) {
  return (
    <Stack
      as="form"
      data-element-id="mcp-setup-remote-form"
      onSubmit={(event) => {
        event.preventDefault();
        checkConnectorURL();
      }}
      mt="4"
      space="4"
    >
      <div>
        <FieldLabel weight="semibold" scale="sm">
          <span>
            <Trans id="HcoErl" /* Run this command on your remote server: */ />
          </span>{" "}
          <TextLink
            data-element-id="mcp-setup-remote-help-link"
            variant="link"
            href="https://www.typingmind.com/mcp"
            target="_blank"
          >
            <Trans id="iOB_aF" /* (Need help?) */ />
          </TextLink>
        </FieldLabel>
        <Stack my="1" tone="captionGray" textSize="sm">
          <Trans
            id="fH9oBd" /* System requirements: NodeJS 18+. Change the "PORT" and "auth-token" to your own value. Mak... */
          />
        </Stack>
        <CommandSnippetRow>
          <Text truncate ps="2">
            {npxCommandWithPort}
          </Text>
          <CopyContentButton content={npxCommandWithPort} />
        </CommandSnippetRow>
      </div>
      <Stack space="1">
        <FieldLabel weight="semibold" scale="sm">
          <Trans id="JzzUuP" /* Enter your server URL: */ />
        </FieldLabel>
        <div>
          <StyledTextInput
            data-element-id="mcp-setup-remote-url-input"
            placeholder={translate({
              id: "qaFowd" /* http://mcp.yourcompany.com:8080 */,
            })}
            value={connectorURL}
            onChange={(event) => setConnectorURL(event.target.value)}
          />
        </div>
      </Stack>
      <Stack space="1">
        <FieldLabel weight="semibold" scale="sm">
          <Trans id="qh_ejJ" /* Authentication Token: */ />
        </FieldLabel>
        <div>
          <StyledTextInput
            data-element-id="mcp-setup-remote-token-input"
            placeholder="xxxxxxxxxxxxxxxxxxxxxxx"
            value={connectorAuthToken}
            onChange={(event) => setConnectorAuthToken(event.target.value)}
          />
        </div>
      </Stack>
      <SplitRow gap="2">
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
        {connectionStatus === "waiting" ? (
          <Row justify="start" gap="2" textSize="sm">
            <LoadingSpinner />{" "}
            <span>
              <Trans id="_BBXeA" /* Connecting to server... */ />
            </span>
          </Row>
        ) : (
          <div />
        )}
        <ThemedButton
          data-element-id="mcp-setup-remote-connect-button"
          disabled={connectionStatus === "waiting"}
          type="submit"
        >
          <Trans id="iSLIjg" /* Connect */ />
        </ThemedButton>
      </SplitRow>
      {connectionStatus === "connected" && (
        <div>
          <StatusMessageRow>
            <GreenCheckIcon />{" "}
            <span>
              <Trans id="aW2EC2" /* Connected to remote server! */ />
            </span>
          </StatusMessageRow>
          <Stack mt="4">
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
          </Stack>
        </div>
      )}
      {connectionStatus === "error" && (
        <StatusMessageRow tone="error">
          <span>
            <Trans
              id="Uhcg5w"
              /* Error: {errorMessage} */ values={{
                errorMessage,
              }}
            />
          </span>
        </StatusMessageRow>
      )}
    </Stack>
  );
}
