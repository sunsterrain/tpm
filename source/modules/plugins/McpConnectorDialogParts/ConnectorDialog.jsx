import { LabeledCheckbox } from "../../ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";

import { ChevronLeftIcon } from "../../icons/ChevronLeftIcon.jsx";
import "../McpConnectorDialog.jsx";
import { RefreshIcon } from "../../ChatStorage.jsx";
import { CloudIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { CloudLoginForm } from "../../account/CloudLoginForm.jsx";
import { McpSetupPanel } from "../McpSetupPanel.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { useCloudToken } from "../../account/CloudTokenHook.jsx";
import { useMcpConnector } from "../McpConnectorProvider.jsx";
import { useMcpClients } from "../OAuthClient.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useCallback, useEffect, useState } from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { DialogHeading } from "../../components/ui/DialogHeading.jsx";

import { GreenBanner } from "../../components/common/GreenBanner.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { ConnectorArrowEnd } from "../../components/layout/ConnectorArrowEnd.jsx";
import { ConnectorArrowStart } from "../../components/layout/ConnectorArrowStart.jsx";
import { ConnectorDeviceColumn } from "../../components/layout/ConnectorDeviceColumn.jsx";
import { ConnectorDeviceLabel } from "../../components/text/ConnectorDeviceLabel.jsx";
import { ConnectorDeviceTile } from "../../components/layout/ConnectorDeviceTile.jsx";
import { ConnectorLinkLine } from "../../components/layout/ConnectorLinkLine.jsx";
import { ConnectorToolButton } from "../../components/icons/ConnectorToolButton.jsx";
import {
  CheckingColumn,
  CloudConnectorIcon,
  ConnectedTo0PrivateConnectorAText,
  ConnectorIcon,
  ConnectorLoginNote,
  ConnectorOptionRadio,
  ConnectorTile,
  DeviceIcon,
  LoginRequiredCard,
  LoginRequiredText,
  McpConnectorItem,
  McpConnectorLoginBackButton,
  McpConnectorPrivateSetupLink,
  OnlineText,
  PrivateConnectorIcon,
  PrivateConnectorNote,
  ServerConnectorLine,
  ServerIconLarge,
  SetupRequiredText,
  YourDeviceRow,
} from "./ConnectorDialogElements.jsx";
export function ConnectorDialog({
  open,
  setOpen,
  onSelect,
  currentConnectorID,
}) {
  const { getAvailableConnectors } = useMcpClients();
  const { savedMCPConnectorDetails } = useMcpConnector();
  const { cloudTokenPayload } = useCloudToken();
  const availableConnectors = getAvailableConnectors();
  const [availableConnectorID, setAvailableConnectorID] = useState(
    currentConnectorID || null,
  );
  const [isChecked, setIsChecked] = useState(false);
  const [statusByConnectorID, setStatusByConnectorID] = useState({});
  const [checkingByConnectorID, setCheckingByConnectorID] = useState({});
  const [showMcpSetupPanel, setShowMcpSetupPanel] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const loadConnectors = useCallback(async () => {
    const availableConnectors = getAvailableConnectors();
    const options = {};
    for (const connector of availableConnectors) {
      try {
        options[connector.id] = "checking";
        setStatusByConnectorID({
          ...options,
        });
        const readyStatus = await connector.getReadyStatus();
        options[connector.id] = readyStatus ? "ready" : "not-ready";
        setStatusByConnectorID({
          ...options,
        });
      } catch (error) {
        console.error(`Error checking status for ${connector.id}:`, error);
        options[connector.id] = "not-ready";
        setStatusByConnectorID({
          ...options,
        });
      }
    }
  }, [getAvailableConnectors]);
  const checkConnectorStatus = useCallback(async (found) => {
    try {
      setStatusByConnectorID((previousRecord) => ({
        ...previousRecord,
        [found.id]: "checking",
      }));
      await new Promise((resolve) => setTimeout(resolve, 1e3));
      const readyStatus = await found.getReadyStatus();
      setStatusByConnectorID((previousRecord) => ({
        ...previousRecord,
        [found.id]: readyStatus ? "ready" : "not-ready",
      }));
    } catch (error) {
      console.error(`Error checking status for ${found.id}:`, error);
      setStatusByConnectorID((previousRecord) => ({
        ...previousRecord,
        [found.id]: "not-ready",
      }));
    }
  }, []);
  useEffect(() => {
    if (open) {
      setAvailableConnectorID(currentConnectorID || null);
      setIsChecked(false);
      setShowMcpSetupPanel(false);
      setIsLoading(false);
      loadConnectors();
    } else {
      setStatusByConnectorID({});
      setCheckingByConnectorID({});
      setShowMcpSetupPanel(false);
      setIsLoading(false);
    }
  }, [open, currentConnectorID, loadConnectors]);
  const recheckConnector = async (event, availableConnector) => {
    event.stopPropagation();
    setCheckingByConnectorID((previousRecord) => ({
      ...previousRecord,
      [availableConnector.id]: true,
    }));
    setStatusByConnectorID((previousRecord) => ({
      ...previousRecord,
      [availableConnector.id]: "checking",
    }));
    const amount = +Math.random() + 0.5;
    await new Promise((resolve) => setTimeout(resolve, 1e3 * amount));
    await checkConnectorStatus(availableConnector);
    setCheckingByConnectorID((previousRecord) => ({
      ...previousRecord,
      [availableConnector.id]: false,
    }));
  };
  const email = cloudTokenPayload?.user?.email;
  const privateConnectorAddress = (() => {
    if (!savedMCPConnectorDetails?.url) return null;
    try {
      const uRL = new URL(savedMCPConnectorDetails.url);
      const hostname = uRL.hostname;
      const port = uRL.port || (uRL.protocol === "https:" ? "443" : "80");
      return `${hostname}:${port}`;
    } catch {
      return savedMCPConnectorDetails.url;
    }
  })();
  const setOpen2 = () => {
    setOpen(false);
    setAvailableConnectorID(null);
    setIsChecked(false);
  };
  return (
    <AppDialog
      data-element-id="mcp-connector-dialog"
      position="top"
      open={open}
      setOpen={setOpen2}
      extraWide={true}
      showCloseButton={false}
    >
      {showMcpSetupPanel ? (
        <McpSetupPanel
          onDoneClick={async () => {
            setShowMcpSetupPanel(false);
            const found = availableConnectors.find(
              (availableConnector) =>
                availableConnector.id === "MCP_CONNECTOR_PRIVATE",
            );
            if (found) {
              await checkConnectorStatus(found);
            }
          }}
        />
      ) : isLoading ? (
        <Column align="center">
          <div className="w-full max-w-[350px]">
            <McpConnectorLoginBackButton
              data-element-id="mcp-connector-login-back-button"
              onClick={() => setIsLoading(false)}
            >
              <ChevronLeftIcon className="w-4 h-4" />
              <Text scale="sm">
                <Trans id="iH8pgl" /* Back */ />
              </Text>
            </McpConnectorLoginBackButton>
            <CloudLoginForm
              onLoggedIn={async () => {
                setIsLoading(false);
                const found = availableConnectors.find(
                  (availableConnector) =>
                    availableConnector.id === "MCP_CONNECTOR_TM_CLOUD",
                );
                if (found) {
                  await checkConnectorStatus(found);
                }
              }}
            />
          </div>
        </Column>
      ) : (
        <div>
          <CenteredRow mb="4">
            <DialogHeading weight="bold">
              <Trans id="vjLwPu" /* Select MCP Connector */ />
            </DialogHeading>
          </CenteredRow>
          <Stack mb="6">
            <YourDeviceRow>
              <ConnectorDeviceColumn>
                <ConnectorDeviceTile line="blueSoft" fill="blueSoft">
                  <DeviceIcon />
                </ConnectorDeviceTile>
                <ConnectorDeviceLabel>
                  <Trans id="kv2GrU" /* Your Device */ />
                </ConnectorDeviceLabel>
              </ConnectorDeviceColumn>
              <ConnectorLinkLine>
                <ServerConnectorLine>
                  <ConnectorArrowStart />
                  <ConnectorArrowEnd />
                </ServerConnectorLine>
              </ConnectorLinkLine>
              <ConnectorDeviceColumn>
                <ConnectorTile>
                  <ConnectorIcon />
                </ConnectorTile>
                <ConnectorDeviceLabel>
                  <Trans id="wIGJyX" /* MCP Connector */ />
                </ConnectorDeviceLabel>
              </ConnectorDeviceColumn>
              <ConnectorLinkLine>
                <ServerConnectorLine>
                  <ConnectorArrowStart />
                  <ConnectorArrowEnd />
                </ServerConnectorLine>
              </ConnectorLinkLine>
              <ConnectorDeviceColumn>
                <ConnectorDeviceTile line="greenSoft" fill="greenSoft">
                  <ServerIconLarge />
                </ConnectorDeviceTile>
                <ConnectorDeviceLabel>
                  <Trans id="9NBDhx" /* Remote MCP Servers */ />
                </ConnectorDeviceLabel>
              </ConnectorDeviceColumn>
            </YourDeviceRow>
          </Stack>
          <Stack space="3" mb="6">
            {availableConnectors.map((availableConnector) => (
              <McpConnectorItem
                data-element-id="mcp-connector-item"
                data-element-key={availableConnector.id}
                onClick={() => setAvailableConnectorID(availableConnector.id)}
                className={joinClassNames(
                  "border-2",
                  availableConnectorID === availableConnector.id
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600",
                )}
                key={availableConnector.id}
              >
                <Column responsiveRow className="sm:items-start" gap="3">
                  <ConnectorOptionRadio
                    className={
                      availableConnectorID === availableConnector.id
                        ? "border-blue-500 bg-blue-500"
                        : "border-gray-400 dark:border-gray-500"
                    }
                  >
                    {availableConnectorID === availableConnector.id ? (
                      <Box box="2" rounded="full" fill="white" />
                    ) : null}
                  </ConnectorOptionRadio>
                  <CheckingColumn>
                    <Stack grow>
                      <Row gap="2" weight="semibold" tone="grayStrong">
                        {availableConnector.id === "MCP_CONNECTOR_TM_CLOUD" ? (
                          <CloudConnectorIcon />
                        ) : availableConnector.id ===
                          "MCP_CONNECTOR_PRIVATE" ? (
                          <PrivateConnectorIcon />
                        ) : null}
                        <span>{availableConnector.name}</span>
                      </Row>
                      {availableConnector.description ? (
                        <Box tone="gray" textSize="xs" mt="1">
                          {availableConnector.description}
                        </Box>
                      ) : null}
                    </Stack>
                    {statusByConnectorID[availableConnector.id] ? (
                      <Row gap="2" shrinkNone>
                        {statusByConnectorID[availableConnector.id] ===
                        "checking" ? (
                          <>
                            <LoadingSpinner className="w-3 h-3 text-gray-400" />
                            <Text tone="gray" scale="xs">
                              <Trans id="pWT04I" /* Checking... */ />
                            </Text>
                          </>
                        ) : statusByConnectorID[availableConnector.id] ===
                          "ready" ? (
                          <>
                            <ConnectorToolButton
                              data-element-id="mcp-connector-refresh-button"
                              onClick={(event) =>
                                recheckConnector(event, availableConnector)
                              }
                              disabled={
                                checkingByConnectorID[availableConnector.id]
                              }
                              className={joinClassNames(
                                "hover:text-gray-600 dark:hover:text-gray-300",
                                checkingByConnectorID[availableConnector.id] &&
                                  "opacity-50 cursor-not-allowed",
                              )}
                              title={i18n._({
                                id: "pTGa_J" /* Refresh status */,
                              })}
                            >
                              <RefreshIcon
                                className={joinClassNames(
                                  "w-3 h-3",
                                  checkingByConnectorID[
                                    availableConnector.id
                                  ] && "animate-spin",
                                )}
                              />
                            </ConnectorToolButton>
                            <Box box="3" rounded="full" fill="green" />
                            <OnlineText>
                              <Trans id="oXOSPE" /* Online */ />
                            </OnlineText>
                          </>
                        ) : statusByConnectorID[availableConnector.id] ===
                          "not-ready" ? (
                          <>
                            <ConnectorToolButton
                              data-element-id="mcp-connector-refresh-button"
                              onClick={(event) =>
                                recheckConnector(event, availableConnector)
                              }
                              disabled={
                                checkingByConnectorID[availableConnector.id]
                              }
                              className={joinClassNames(
                                "hover:text-gray-600 dark:hover:text-gray-300",
                                checkingByConnectorID[availableConnector.id] &&
                                  "opacity-50 cursor-not-allowed",
                              )}
                              title={i18n._({
                                id: "pTGa_J" /* Refresh status */,
                              })}
                            >
                              <RefreshIcon
                                className={joinClassNames(
                                  "w-3 h-3",
                                  checkingByConnectorID[
                                    availableConnector.id
                                  ] && "animate-spin",
                                )}
                              />
                            </ConnectorToolButton>
                            <Box
                              box="3"
                              rounded="full"
                              className="bg-gray-400"
                            />
                            <SetupRequiredText>
                              <Trans id="rrvhQC" /* Setup Required */ />
                            </SetupRequiredText>
                          </>
                        ) : null}
                      </Row>
                    ) : null}
                  </CheckingColumn>
                </Column>
              </McpConnectorItem>
            ))}
          </Stack>
          {availableConnectorID === "MCP_CONNECTOR_TM_CLOUD" &&
          statusByConnectorID[availableConnectorID] === "ready" &&
          cloudTokenPayload?.user?.email ? (
            <GreenBanner>
              <div>
                <ConnectedTo0PrivateConnectorAText>
                  <Trans
                    id="jm8fwM"
                    /* Logged in as <0>{cloudUserEmail}</0> */ values={{
                      cloudUserEmail: email,
                    }}
                    components={{
                      0: <span className="font-mono" />,
                    }}
                  />
                </ConnectedTo0PrivateConnectorAText>
                <PrivateConnectorNote>
                  <Trans
                    id="yiqGVh" /* Your MCP requests will be routed through TypingMind Cloud. */
                  />
                </PrivateConnectorNote>
              </div>
            </GreenBanner>
          ) : availableConnectorID === "MCP_CONNECTOR_PRIVATE" &&
            statusByConnectorID[availableConnectorID] === "ready" &&
            savedMCPConnectorDetails?.url ? (
            <GreenBanner>
              <div>
                <ConnectedTo0PrivateConnectorAText>
                  <Trans
                    id="esxpva"
                    /* Connected to <0>{privateConnectorAddress}</0> */ values={{
                      privateConnectorAddress,
                    }}
                    components={{
                      0: (
                        <McpConnectorPrivateSetupLink
                          data-element-id="mcp-connector-private-setup-link-button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setShowMcpSetupPanel(true);
                          }}
                        />
                      ),
                    }}
                  />
                </ConnectedTo0PrivateConnectorAText>
                <PrivateConnectorNote>
                  <Trans
                    id="Z2tX7W" /* Your MCP requests will be routed through your private connector. */
                  />
                </PrivateConnectorNote>
              </div>
            </GreenBanner>
          ) : availableConnectorID &&
            statusByConnectorID[availableConnectorID] === "not-ready" ? (
            <LoginRequiredCard>
              <SplitRow gap="4">
                <Stack grow>
                  <LoginRequiredText>
                    {availableConnectorID === "MCP_CONNECTOR_TM_CLOUD"
                      ? i18n._({
                          id: "SYIxS6" /* Login Required */,
                        })
                      : i18n._({
                          id: "rrvhQC" /* Setup Required */,
                        })}
                  </LoginRequiredText>
                  <ConnectorLoginNote>
                    {availableConnectorID === "MCP_CONNECTOR_TM_CLOUD"
                      ? i18n._({
                          id: "D1RVvv" /* Please login to use TypingMind Cloud connector. */,
                        })
                      : i18n._({
                          id: "iGmdso" /* Please setup your private MCP connector before connecting. */,
                        })}
                  </ConnectorLoginNote>
                </Stack>
                {availableConnectorID === "MCP_CONNECTOR_TM_CLOUD" ? (
                  <ThemedButton
                    data-element-id="mcp-connector-login-button"
                    theme="blue"
                    onClick={(event) => {
                      event.stopPropagation();
                      setIsLoading(true);
                    }}
                    className="px-6"
                  >
                    <Row gap="2">
                      <CloudIcon className="w-4 h-4" />
                      <span>
                        <Trans id="z0t9bb" /* Login */ />
                      </span>
                    </Row>
                  </ThemedButton>
                ) : availableConnectorID === "MCP_CONNECTOR_PRIVATE" ? (
                  <ThemedButton
                    data-element-id="mcp-connector-private-setup-button"
                    theme="slate"
                    onClick={(event) => {
                      event.stopPropagation();
                      setShowMcpSetupPanel(true);
                    }}
                    className="px-6"
                  >
                    <Trans id="RDjuBN" /* Setup */ />
                  </ThemedButton>
                ) : null}
              </SplitRow>
            </LoginRequiredCard>
          ) : null}
          <Stack mb="6">
            <LabeledCheckbox
              data-element-id="mcp-connector-remember-checkbox"
              checked={isChecked}
              onChange={(event) => setIsChecked(event.target.checked)}
              label={i18n._({
                id: "18_9zf" /* Remember this choice for all future connections */,
              })}
              labelClassName="text-sm"
            />
          </Stack>
          <Row gap="3" justify="end" align="none">
            <ThemedButton
              data-element-id="mcp-connector-cancel-button"
              theme="slate"
              onClick={setOpen2}
              className="px-6"
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="mcp-connector-select-button"
              theme="blue"
              onClick={() => {
                if (availableConnectorID) {
                  onSelect({
                    connectorID: availableConnectorID,
                    rememberChoice: isChecked,
                  });
                  setOpen(false);
                  setAvailableConnectorID(null);
                  setIsChecked(false);
                }
              }}
              disabled={
                !availableConnectorID ||
                statusByConnectorID[availableConnectorID] !== "ready"
              }
              className="px-6"
            >
              <Trans id="ojBKr2" /* Select Connector */ />
            </ThemedButton>
          </Row>
        </div>
      )}
    </AppDialog>
  );
}
