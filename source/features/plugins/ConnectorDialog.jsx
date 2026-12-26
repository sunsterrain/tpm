import { Box } from "../../shared/ui/Box.jsx";
import { AvailableConnectorList } from "./AvailableConnectorList.jsx";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";

import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.jsx";

import { CloudIcon } from "../../shared/icons/libraryIcons.ts";

import { CloudLoginForm } from "../authentication/CloudLoginForm.jsx";
import { McpSetupPanel } from "./McpSetupPanel.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useCloudToken } from "../account/useCloudToken.ts";
import { useMcpConnector } from "./McpConnectorProvider.jsx";
import { useMcpClients } from "./OAuthClient.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useCallback, useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { GreenBanner } from "./ui/GreenBanner.jsx";

import { ConnectorArrowEnd } from "./ui/ConnectorArrowEnd.jsx";
import { ConnectorArrowStart } from "./ui/ConnectorArrowStart.jsx";
import { ConnectorDeviceColumn } from "./ui/ConnectorDeviceColumn.jsx";
import { ConnectorDeviceLabel } from "./ui/ConnectorDeviceLabel.jsx";
import { ConnectorDeviceTile } from "./ui/ConnectorDeviceTile.jsx";
import { ConnectorLinkLine } from "./ui/ConnectorLinkLine.jsx";

import {
  ConnectorConnectedText,
  ConnectorIcon,
  ConnectorLoginNote,
  ConnectorTile,
  DeviceIcon,
  LoginRequiredCard,
  LoginRequiredText,
  McpConnectorLoginBackButton,
  McpConnectorPrivateSetupLink,
  PrivateConnectorNote,
  ServerConnectorLine,
  ServerIconLarge,
  YourDeviceRow,
} from "./ConnectorDialogElements.jsx";

function getPrivateConnectorAddress(savedMCPConnectorDetails) {
  if (!savedMCPConnectorDetails?.url) return null;
  try {
    const parsedURL = new URL(savedMCPConnectorDetails.url);
    const hostname = parsedURL.hostname;
    const port = parsedURL.port || (parsedURL.protocol === "https:" ? "443" : "80");
    return `${hostname}:${port}`;
  } catch {
    return savedMCPConnectorDetails.url;
  }
}

function ConnectorDetails({
  availableConnectorID,
  statusByConnectorID,
  cloudTokenPayload,
  email,
  savedMCPConnectorDetails,
  privateConnectorAddress,
  setShowMcpSetupPanel,
  setIsLoading,
}) {
  if (
    availableConnectorID === "MCP_CONNECTOR_TM_CLOUD" &&
    statusByConnectorID[availableConnectorID] === "ready" &&
    cloudTokenPayload?.user?.email
  )
    return (
      <GreenBanner>
        <div>
          <ConnectorConnectedText>
            <Trans
              id="jm8fwM"
              /* Logged in as <0>{cloudUserEmail}</0> */ values={{
                cloudUserEmail: email,
              }}
              components={{
                0: <Text mono />,
              }}
            />
          </ConnectorConnectedText>
          <PrivateConnectorNote>
            <Trans id="yiqGVh" /* Your MCP requests will be routed through TypingMind Cloud. */ />
          </PrivateConnectorNote>
        </div>
      </GreenBanner>
    );
  if (
    availableConnectorID === "MCP_CONNECTOR_PRIVATE" &&
    statusByConnectorID[availableConnectorID] === "ready" &&
    savedMCPConnectorDetails?.url
  )
    return (
      <GreenBanner>
        <div>
          <ConnectorConnectedText>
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
          </ConnectorConnectedText>
          <PrivateConnectorNote>
            <Trans
              id="Z2tX7W" /* Your MCP requests will be routed through your private connector. */
            />
          </PrivateConnectorNote>
        </div>
      </GreenBanner>
    );
  if (availableConnectorID && statusByConnectorID[availableConnectorID] === "not-ready")
    return (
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
    );
  return null;
}

export function ConnectorDialog({ open, setOpen, onSelect, currentConnectorID }) {
  const { getAvailableConnectors } = useMcpClients();
  const { savedMCPConnectorDetails } = useMcpConnector();
  const { cloudTokenPayload } = useCloudToken();
  const availableConnectors = getAvailableConnectors();
  const [availableConnectorID, setAvailableConnectorID] = useState(currentConnectorID || null);
  const [rememberChoice, setRememberChoice] = useState(false);
  const [statusByConnectorID, setStatusByConnectorID] = useState({});
  const [checkingByConnectorID, setCheckingByConnectorID] = useState({});
  const [showMcpSetupPanel, setShowMcpSetupPanel] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const loadConnectors = useCallback(async () => {
    const availableConnectors = getAvailableConnectors();
    const statuses = {};
    for (const connector of availableConnectors) {
      try {
        statuses[connector.id] = "checking";
        setStatusByConnectorID({
          ...statuses,
        });
        const readyStatus = await connector.getReadyStatus();
        statuses[connector.id] = readyStatus ? "ready" : "not-ready";
        setStatusByConnectorID({
          ...statuses,
        });
      } catch (error) {
        console.error(`Error checking status for ${connector.id}:`, error);
        statuses[connector.id] = "not-ready";
        setStatusByConnectorID({
          ...statuses,
        });
      }
    }
  }, [getAvailableConnectors]);
  const checkConnectorStatus = useCallback(async (openedConnector) => {
    try {
      setStatusByConnectorID((previousRecord) => ({
        ...previousRecord,
        [openedConnector.id]: "checking",
      }));
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const readyStatus = await openedConnector.getReadyStatus();
      setStatusByConnectorID((previousRecord) => ({
        ...previousRecord,
        [openedConnector.id]: readyStatus ? "ready" : "not-ready",
      }));
    } catch (error) {
      console.error(`Error checking status for ${openedConnector.id}:`, error);
      setStatusByConnectorID((previousRecord) => ({
        ...previousRecord,
        [openedConnector.id]: "not-ready",
      }));
    }
  }, []);
  useEffect(() => {
    if (open) {
      setAvailableConnectorID(currentConnectorID || null);
      setRememberChoice(false);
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
    const delaySeconds = +Math.random() + 0.5;
    await new Promise((resolve) => setTimeout(resolve, 1000 * delaySeconds));
    await checkConnectorStatus(availableConnector);
    setCheckingByConnectorID((previousRecord) => ({
      ...previousRecord,
      [availableConnector.id]: false,
    }));
  };
  const email = cloudTokenPayload?.user?.email;
  const privateConnectorAddress = getPrivateConnectorAddress(savedMCPConnectorDetails);
  const closeDialog = () => {
    setOpen(false);
    setAvailableConnectorID(null);
    setRememberChoice(false);
  };
  return (
    <AppDialog
      data-element-id="mcp-connector-dialog"
      position="top"
      open={open}
      setOpen={closeDialog}
      size="xl"
      showCloseButton={false}
    >
      {showMcpSetupPanel ? (
        <McpSetupPanel
          onDoneClick={async () => {
            setShowMcpSetupPanel(false);
            const matchingConnector = availableConnectors.find(
              (availableConnector) => availableConnector.id === "MCP_CONNECTOR_PRIVATE",
            );
            if (matchingConnector) {
              await checkConnectorStatus(matchingConnector);
            }
          }}
        />
      ) : isLoading ? (
        <Column align="center">
          <Box fullWidth maxWidth="350px">
            <McpConnectorLoginBackButton
              data-element-id="mcp-connector-login-back-button"
              onClick={() => setIsLoading(false)}
            >
              <ChevronLeftIcon size="4" />
              <Text scale="sm">
                <Trans id="iH8pgl" /* Back */ />
              </Text>
            </McpConnectorLoginBackButton>
            <CloudLoginForm
              onLoggedIn={async () => {
                setIsLoading(false);
                const matchingConnector = availableConnectors.find(
                  (availableConnector) => availableConnector.id === "MCP_CONNECTOR_TM_CLOUD",
                );
                if (matchingConnector) {
                  await checkConnectorStatus(matchingConnector);
                }
              }}
            />
          </Box>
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
          <AvailableConnectorList
            availableConnectors={availableConnectors}
            setAvailableConnectorID={setAvailableConnectorID}
            availableConnectorID={availableConnectorID}
            statusByConnectorID={statusByConnectorID}
            recheckConnector={recheckConnector}
            checkingByConnectorID={checkingByConnectorID}
          />
          <ConnectorDetails
            availableConnectorID={availableConnectorID}
            statusByConnectorID={statusByConnectorID}
            cloudTokenPayload={cloudTokenPayload}
            email={email}
            savedMCPConnectorDetails={savedMCPConnectorDetails}
            privateConnectorAddress={privateConnectorAddress}
            setShowMcpSetupPanel={setShowMcpSetupPanel}
            setIsLoading={setIsLoading}
          />
          <Stack mb="6">
            <LabeledCheckbox
              data-element-id="mcp-connector-remember-checkbox"
              checked={rememberChoice}
              onChange={(event) => setRememberChoice(event.target.checked)}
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
              onClick={closeDialog}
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
                    rememberChoice,
                  });
                  setOpen(false);
                  setAvailableConnectorID(null);
                  setRememberChoice(false);
                }
              }}
              disabled={
                !availableConnectorID || statusByConnectorID[availableConnectorID] !== "ready"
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
