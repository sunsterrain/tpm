import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { CopyContentButton } from "../../ui/CopyContentButton.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
import { FieldLabel } from "../../components/ui/FieldLabel.jsx";
import { MonoBlock } from "../../components/common/MonoBlock.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { GrayCaptionBlock } from "../../components/common/GrayCaptionBlock.jsx";
export function McpSetupLearnMoreLink({
  savedMCPConnectorDetails,
  handleConnectorURLAuthToken,
  isConnecting,
  connectToServer,
  lastConnectorChecked,
  connectorCheckError,
  lastCheckedTimeAgo,
  setSavedMCPConnectorDetails,
  setText,
  changeServerURL,
  setText2: $10,
  setText3: setText2,
  stopPolling,
  onDoneClick,
  connectorType,
  callback: translate,
  y: selectedConnectorType,
  setFlag,
  selectConnectorType,
  updateText,
  content,
  connectorURL,
  setText4: setText3,
  serverURL,
  connectionStatus,
  handleThemedButtonClick,
  errorMessage,
  content2,
  connectorURL2,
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
        <Stack
          space="4"
          mt="4"
          borderTop
          className="border-gray-200"
          pt="4"
          extraClassName="dark:border-slate-700"
        >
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
              <SplitRow
                weight="semibold"
                className="font-mono"
                textSize="sm"
                extraClassName="bg-gray-200 dark:bg-slate-700"
                padding="2"
                rounded="md"
                my="2"
                gap="2"
              >
                <Text truncate className="ps-2">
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
              </SplitRow>
            </Stack>
          ) : savedMCPConnectorDetails.lastSetupServerMode === "remote" ? (
            <Stack space="2">
              <FieldLabel weight="semibold" scale="sm">
                <Trans id="yNsVqk" /* Authentication Token */ />
              </FieldLabel>
              <MonoBlock>{savedMCPConnectorDetails.token}</MonoBlock>
            </Stack>
          ) : null}
          <div className={""}>
            <FieldLabel weight="semibold" scale="sm" layout="rowStart" gap="2">
              <span>
                <Trans id="uAQUqI" /* Status */ />
              </span>
              <LinkButton
                data-element-id="mcp-setup-status-check-button"
                onClick={async () => {
                  if (!isConnecting) {
                    connectToServer({
                      connectorURL: savedMCPConnectorDetails.url,
                      authToken: savedMCPConnectorDetails.token,
                    });
                  }
                }}
                weight="semibold"
                padding="iconMd"
              >
                <Trans id="vVs0rW" /* Click to check */ />
              </LinkButton>
            </FieldLabel>
            <Row justify="start" gap="2">
              {isConnecting ? (
                <LoadingSpinner />
              ) : lastConnectorChecked ? (
                connectorCheckError ? (
                  <div className="text-red-500 font-semibold">
                    <Trans
                      id="HrLM4i"
                      /* Error: {connectorCheckError} */ values={{
                        connectorCheckError,
                      }}
                    />
                  </div>
                ) : (
                  <div className="text-green-500 font-semibold">
                    <Trans id="ckH3fT" /* Ready */ />{" "}
                    {lastConnectorChecked ? (
                      <Text
                        tone="captionGray"
                        scale="xs"
                        className="font-normal"
                      >
                        <Trans
                          id="Er13Wt"
                          /* (Last checked: {lastCheckedTimeAgo}) */ values={{
                            lastCheckedTimeAgo,
                          }}
                        />
                      </Text>
                    ) : null}
                  </div>
                )
              ) : null}
            </Row>
          </div>
          <SplitRow gap="2">
            <ConfirmationButton
              data-element-id="mcp-setup-reset-button"
              confirmText={() => (
                <Text
                  tone="error"
                  className="hover:underline"
                  weight="semibold"
                >
                  <Trans id="2LzVdb" /* Delete and re-setup MCP Connector? */ />
                </Text>
              )}
              onConfirmed={() => {
                setSavedMCPConnectorDetails(undefined);
                setText("");
                changeServerURL("");
                $10("waiting");
                setText2("");
                stopPolling();
              }}
            >
              <Text tone="error" weight="semibold" className="hover:underline">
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
        </Stack>
      ) : (
        <div>
          <Row className="items-baseline" justify="start" gap="2" align="none">
            <Stack weight="semibold" textSize="sm" mb="2">
              <Trans id="Xg-9kK" /* Select where to run MCP servers */ />
            </Stack>
            {connectorType ? (
              <Stack
                className="bg-blue-500"
                px="3"
                py="1"
                rounded="lg"
                extraClassName="text-white"
              >
                {connectorType === "local"
                  ? translate({
                      id: "d5zxa4" /* Local */,
                    })
                  : translate({
                      id: "qlAIQ1" /* Remote */,
                    })}
              </Stack>
            ) : null}
          </Row>
          {connectorType === "" ? (
            <Column gap="4">
              {[
                {
                  id: "local",
                  label: translate({
                    id: "xqoJ1u" /* This Device */,
                  }),
                  features: [
                    translate({
                      id: "3WkBgA" /* Run MCP servers directly on this device */,
                    }),
                    translate({
                      id: "BwAUx_" /* Easy access local files, folders, and apps (read/write/execute) */,
                    }),
                    translate({
                      id: "9l4ATe" /* Keep the servers running in the background to use the MCP tools */,
                    }),
                  ],
                  tags: [
                    translate({
                      id: "SPNbMN" /* Easy setup */,
                    }),
                    translate({
                      id: "dDfWQx" /* Single device only */,
                    }),
                  ],
                },
                {
                  id: "remote",
                  label: translate({
                    id: "91qraF" /* Remote Server */,
                  }),
                  features: [
                    translate({
                      id: "8lyIgp" /* Use your own remote server to run MCP */,
                    }),
                    translate({
                      id: "qJw3vL" /* Securely run MCP servers without giving access to your local device */,
                    }),
                    translate({
                      id: "rBPHiL" /* Easy access to MCP tools on TypingMind across multiple devices */,
                    }),
                  ],
                  tags: [
                    translate({
                      id: "eiGNYb" /* Advanced setup */,
                    }),
                    translate({
                      id: "Pg-8AP" /* Isolated environment */,
                    }),
                  ],
                },
              ].map((item) => (
                <label
                  className={joinClassNames(
                    "block rounded-lg border  shadow-md cursor-pointer",
                    item.id === selectedConnectorType
                      ? "border-blue-500 ring-1 ring-blue-500"
                      : "dark:border-zinc-600 border-gray-200",
                  )}
                  key={item.label}
                >
                  <SplitRow
                    borderBottom
                    className="dark:border-zinc-400 border-gray-200"
                    gap="2"
                    py="3"
                    px="4"
                  >
                    <Row justify="start" gap="2">
                      <input
                        data-element-id="mcp-setup-mode-radio-input"
                        data-element-key={item.id}
                        type="radio"
                        checked={item.id === selectedConnectorType}
                        onChange={() => setFlag(item.id)}
                      />
                      <Paragraph weight="bold" nowrap>
                        {item.label}
                      </Paragraph>
                    </Row>
                    <Row
                      justify="end"
                      className="sm:justify-center"
                      gap="2"
                      wrapItems
                    >
                      {item.tags.map((tag) => (
                        <Text
                          scale="xs"
                          weight="semibold"
                          tone="captionGray"
                          className="bg-gray-200 dark:bg-slate-700"
                          rounded="full"
                          px="2"
                          py="1"
                          key={tag}
                        >
                          {tag}
                        </Text>
                      ))}
                    </Row>
                  </SplitRow>
                  <Stack space="2" padding="4" textSize="sm" weight="normal">
                    {item.features.map((feature) => (
                      <div className={""} key={feature}>
                        <CheckIcon className="w-4 h-4 text-green-500 inline align-middle" />{" "}
                        {feature}
                      </div>
                    ))}
                  </Stack>
                </label>
              ))}
              <div>
                <ThemedButton
                  data-element-id="mcp-setup-mode-next-button"
                  disabled={!selectedConnectorType}
                  onClick={() => {
                    selectConnectorType(selectedConnectorType);
                  }}
                  className="w-full"
                >
                  <Trans id="hXzOVo" /* Next */ />
                </ThemedButton>
              </div>
            </Column>
          ) : null}
          {connectorType === "remote" ? (
            <Stack
              as="form"
              data-element-id="mcp-setup-remote-form"
              onSubmit={(event) => {
                event.preventDefault();
                updateText();
              }}
              mt="4"
              space="4"
            >
              <div>
                <FieldLabel weight="semibold" scale="sm">
                  <span>
                    <Trans
                      id="HcoErl" /* Run this command on your remote server: */
                    />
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
                <Stack my="1" className="text-gray-500" textSize="sm">
                  <Trans
                    id="fH9oBd" /* System requirements: NodeJS 18+. Change the "PORT" and "auth-token" to your own value. Mak... */
                  />
                </Stack>
                <SplitRow
                  weight="semibold"
                  className="font-mono"
                  textSize="sm"
                  extraClassName="bg-gray-200 dark:bg-slate-700"
                  padding="2"
                  rounded="md"
                  my="2"
                  gap="2"
                >
                  <Text truncate className="ps-2">
                    {content}
                  </Text>
                  <CopyContentButton content={content} />
                </SplitRow>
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
                    onChange={(event) => setText3(event.target.value)}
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
                    value={serverURL}
                    onChange={(event) => changeServerURL(event.target.value)}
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
                  <Row justify="start" gap="2" mt="4" textSize="sm">
                    <CheckIcon className="w-4 h-4 text-green-500" />{" "}
                    <span>
                      <Trans id="aW2EC2" /* Connected to remote server! */ />
                    </span>
                  </Row>
                  <Stack mt="4">
                    <ThemedButton
                      data-element-id="mcp-setup-get-started-button"
                      onClick={handleThemedButtonClick}
                      className="w-full"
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
                <Row
                  justify="start"
                  gap="2"
                  mt="4"
                  textSize="sm"
                  className="text-red-500"
                >
                  <span>
                    <Trans
                      id="Uhcg5w"
                      /* Error: {errorMessage} */ values={{
                        errorMessage,
                      }}
                    />
                  </span>
                </Row>
              )}
            </Stack>
          ) : connectorType === "local" ? (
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
              <Stack my="1" className="text-gray-500" textSize="xs">
                <Trans id="JrVd8v" /* System requirements: NodeJS 18+ */ />
              </Stack>
              <SplitRow
                weight="semibold"
                className="font-mono"
                textSize="sm"
                extraClassName="bg-gray-200 dark:bg-slate-700"
                padding="2"
                rounded="md"
                my="2"
                gap="2"
              >
                <Text truncate className="ps-2">
                  {content2}
                </Text>
                <CopyContentButton content={content2} />
              </SplitRow>
              <GrayCaptionBlock>
                <Trans
                  id="oBPgv1" /* Make sure to run this on the same device as you are running TypingMind. The connection wil... */
                />
              </GrayCaptionBlock>
              {connectionStatus === "waiting" ? (
                <Row justify="start" gap="2" mt="4" textSize="sm">
                  <LoadingSpinner />{" "}
                  <span className="text-orange-500">
                    <Trans id="dLkENx" /* Waiting for server to start... */ />
                  </span>
                </Row>
              ) : null}
              {connectionStatus === "connected" ? (
                <Stack my="4" space="1">
                  <Row
                    justify="start"
                    gap="2"
                    textSize="base"
                    weight="medium"
                    className="text-green-500"
                  >
                    <CheckIcon className="w-4 h-4 text-green-500" />{" "}
                    <span>
                      <Trans id="fdmJ32" /* Server ready! */ />
                    </span>
                  </Row>
                  <div className="font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-xs">
                    {connectorURL2}
                  </div>
                </Stack>
              ) : null}
              {connectionStatus === "error" ? (
                <Row
                  justify="start"
                  gap="2"
                  mt="4"
                  textSize="sm"
                  className="text-red-500"
                >
                  <span>
                    <Trans
                      id="woJuuO"
                      /* Error connecting to server: {errorMessage} */ values={{
                        errorMessage,
                      }}
                    />
                  </span>
                </Row>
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
                    onClick={handleThemedButtonClick}
                    className="w-full"
                  >
                    <span>→</span>
                    <span>
                      <Trans id="ZDIydz" /* Get started */ />
                    </span>
                  </ThemedButton>
                ) : null}
              </SplitRow>
            </Stack>
          ) : null}
        </div>
      )}
    </div>
  );
}
