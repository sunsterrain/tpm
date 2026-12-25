import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { HammerIcon } from "../icons/HammerIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { GrayCaption } from "../components/common/GrayCaption.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Field } from "../components/ui/Field.jsx";
import { GreenSmallBlock } from "../components/common/GreenSmallBlock.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { Box } from "../components/ui/Box.jsx";
function McpConnectorSettings({ type }) {
  return (
    <Stack
      fill="slate"
      box="8"
      layout="row"
      align="center"
      justify="center"
      noShrink
      rounded="full"
      tone="slateBody"
      className="dark:text-white"
    >
      {type === "mcp" || type === "mcp_http" ? (
        <HammerIcon className="w-4 h-4" />
      ) : type === "javascript" ? (
        <CodeFileIcon className="w-4 h-4" />
      ) : type === "http" ? (
        <GlobeIcon className="w-4 h-4" />
      ) : (
        <Text
          scale="tiny"
          weight="semibold"
          extraClassName="bg-blue-100 text-blue-800"
          px="1.5"
          py="0.5"
          rounded="full"
        >
          {type?.substring(0, 2).toUpperCase() || "?"}
        </Text>
      )}
    </Stack>
  );
}
function McpConnectorCredentialsForm({
  credentials = {},
  setCredentials,
  disabled,
  connectionTestFunction,
}) {
  const { _ } = useLingui();
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(false);
  const [text, setText] = useState("");
  const [connectorURL, setConnectorURL] = useState(
    credentials?.connectorURL || "",
  );
  const [connectorAuthToken, setConnectorAuthToken] = useState(
    credentials?.connectorAuthToken || "",
  );
  const [state, setState] = useState(!connectionTestFunction);
  const handleClick = async () => {
    setShowLoadingSpinner(true);
    setText("");
    try {
      await connectionTestFunction?.({
        url: connectorURL,
        authToken: connectorAuthToken,
      });
      setState(true);
    } catch (error) {
      console.error("Error testing connection:", error);
      const { message } = error;
      setText(
        _({
          id: "WeMceQ" /* Connection test failed: {message} */,
          values: {
            message,
          },
        }),
      );
      setState(false);
    } finally {
      setShowLoadingSpinner(false);
    }
  };
  const hasUnsavedChanges = () =>
    connectorURL !== (credentials?.connectorURL || "") ||
    connectorAuthToken !== (credentials?.connectorAuthToken || "");
  return (
    <Stack space="2">
      <Stack space="1">
        <Stack weight="medium">
          <Trans id="FDKbTp" /* MCP Connector Config */ />
        </Stack>
        <GrayCaption>
          <Trans
            id="syvk9G"
            /* Learn more about <0>how to use MCP Connector</0> */ components={{
              0: (
                <TextLink
                  data-element-id="plugins-mcp-connector-learn-more-link"
                  variant="link"
                  weight="semibold"
                  href="https://www.typingmind.com/mcp"
                  target="_blank"
                />
              ),
            }}
          />
        </GrayCaption>
      </Stack>
      <Box
        fill="raised"
        space="4"
        padding="4"
        rounded="lg"
        textSize="sm"
        bordered
        line="medium"
        shadow="md"
        className={joinClassNames(
          "dark:border-gray-500",
          hasUnsavedChanges() ? "outline outline-2 outline-orange-500" : "",
        )}
      >
        <Stack fullWidth>
          <FieldLabel weight="semibold">
            <Trans id="drkIWs" /* Connector URL */ />*
          </FieldLabel>
          <Stack fullWidth my="1">
            <Field
              data-element-id="plugins-mcp-connector-url-input"
              disabled={disabled || showLoadingSpinner}
              type="text"
              placeholder={_({
                id: "SAMK08" /* http://mcp.yourcompany.com:12345 */,
              })}
              variant="raisedLight"
              scale="field"
              rounded="md"
              layout="none"
              focusLineDark="blue"
              className="dark:border-gray-500"
              autoComplete="off"
              value={connectorURL}
              onChange={(event) => setConnectorURL(event.target.value)}
            />
          </Stack>
        </Stack>
        <Stack fullWidth>
          <FieldLabel weight="semibold">
            <Trans id="qk_EkE" /* Auth Token */ />*
          </FieldLabel>
          <Stack fullWidth my="1">
            <SecretInput
              data-element-id="plugins-mcp-connector-token-input"
              disabled={disabled || showLoadingSpinner}
              placeholder={_({
                id: "WIY4Wi" /* Authentication token for MCP Connector */,
              })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
              value={connectorAuthToken}
              onChange={setConnectorAuthToken}
            />
          </Stack>
        </Stack>
        {connectionTestFunction && state ? (
          <GreenSmallBlock>
            <Trans id="_8WJU7" /* MCP servers tested successfully! */ />
          </GreenSmallBlock>
        ) : null}
        {text ? (
          <Box textSize="sm" tone="error" lineClamp="3">
            {text}
          </Box>
        ) : null}
        {hasUnsavedChanges() ? (
          <SplitRow gap="2" my="4">
            <Row justify="start" gap="2">
              {connectionTestFunction ? (
                <ActionButton
                  data-element-id="plugins-mcp-connector-test-button"
                  onClick={handleClick}
                  type="submit"
                  data-tooltip-id="global"
                  gap="2"
                  padding="compact"
                  disabled={disabled || showLoadingSpinner}
                >
                  {showLoadingSpinner ? <LoadingSpinner /> : null}
                  <span>
                    <Trans id="s7uMvM" /* Test Connection */ />
                  </span>
                </ActionButton>
              ) : null}
              <ActionButton
                data-element-id="plugins-mcp-connector-save-button"
                onClick={() => {
                  setCredentials({
                    connectorURL,
                    connectorAuthToken,
                  });
                  setState(!connectionTestFunction);
                }}
                type="submit"
                variant="success"
                gap="2"
                padding="compact"
                disabled={disabled || !state || showLoadingSpinner}
              >
                <span>
                  <Trans id="tfDRzk" /* Save */ />
                </span>
              </ActionButton>
            </Row>
            <ActionButton
              data-element-id="plugins-mcp-connector-discard-button"
              onClick={() => {
                setState(!connectionTestFunction);
                setConnectorURL(credentials?.connectorURL || "");
                setConnectorAuthToken(credentials?.connectorAuthToken || "");
              }}
              type="submit"
              variant="danger"
              gap="2"
              padding="compact"
              disabled={disabled || showLoadingSpinner}
            >
              <span>
                <Trans id="9C6X7Q" /* Discard Changes */ />
              </span>
            </ActionButton>
          </SplitRow>
        ) : null}
      </Box>
    </Stack>
  );
}
export { McpConnectorSettings };
export { McpConnectorCredentialsForm };
