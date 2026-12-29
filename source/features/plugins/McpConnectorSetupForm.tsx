import type { Translate } from "../../shared/types";
import { Stack } from "../../shared/ui/Stack.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Trans } from "@lingui/react";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { CommandSnippetRow } from "./ui/CommandSnippetRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Row } from "../../shared/ui/Row.tsx";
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
