import {
  type ComponentProps,
  type Dispatch,
  type SetStateAction,
  type MouseEvent,
  useCallback,
  useEffect,
  useState,
} from "react";

import { Button } from "../../shared/ui/Button.tsx";
import { SidebarLayoutIcon } from "../../shared/icons/SidebarLayoutIcon.tsx";
import { DisconnectedPlugIcon } from "../../shared/icons/DisconnectedPlugIcon.tsx";
import { CloudOutlineIcon } from "../../shared/icons/CloudOutlineIcon.tsx";

import { AvailableConnectorList } from "./AvailableConnectorList.tsx";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.tsx";

import { CloudIcon } from "../../shared/icons/libraryIcons.ts";

import { CloudLoginForm } from "../authentication/CloudLoginForm.tsx";
import { McpSetupPanel } from "./McpSetupPanel.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useCloudToken } from "../account/useCloudToken.ts";
import { useMcpConnector } from "./McpConnectorProvider.tsx";
import { useMcpClients } from "./OAuthClient.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { GreenBanner } from "./ui/GreenBanner.tsx";

import { ConnectorArrowEnd } from "./ui/ConnectorArrowEnd.tsx";
import { ConnectorArrowStart } from "./ui/ConnectorArrowStart.tsx";
import { ConnectorDeviceColumn } from "./ui/ConnectorDeviceColumn.tsx";
import { ConnectorDeviceLabel } from "./ui/ConnectorDeviceLabel.tsx";
import { ConnectorDeviceTile } from "./ui/ConnectorDeviceTile.tsx";
import { ConnectorLinkLine } from "./ui/ConnectorLinkLine.tsx";

function getPrivateConnectorAddress(savedMCPConnectorDetails: any) {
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

interface ConnectorDetailsProps {
  availableConnectorID: string | null;
  statusByConnectorID: Record<string, any>;
  cloudTokenPayload: any;
  email: string;
  savedMCPConnectorDetails: any;
  privateConnectorAddress: any;
  setShowMcpSetupPanel: Dispatch<SetStateAction<boolean>>;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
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
}: ConnectorDetailsProps) {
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
              id="Logged in as <0>{cloudUserEmail}</0>"
              values={{
                cloudUserEmail: email,
              }}
              components={{
                0: <span className="font-mono" />,
              }}
            />
          </ConnectorConnectedText>
          <PrivateConnectorNote>
            <Trans id="Your MCP requests will be routed through TypingMind Cloud." />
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
              id="Connected to <0>{privateConnectorAddress}</0>"
              values={{
                privateConnectorAddress,
              }}
              components={{
                0: (
                  <button
                    className="font-mono underline hover:text-green-800 dark:hover:text-green-200 transition-colors"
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
            <Trans id="Your MCP requests will be routed through your private connector." />
          </PrivateConnectorNote>
        </div>
      </GreenBanner>
    );
  if (availableConnectorID && statusByConnectorID[availableConnectorID] === "not-ready")
    return (
      <div className="border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mb-6 border">
        <div className="flex justify-between items-center gap-4">
          <div className="flex-1">
            <p className="text-sm font-medium text-yellow-900 dark:text-yellow-100">
              {availableConnectorID === "MCP_CONNECTOR_TM_CLOUD"
                ? i18n._("Login Required")
                : i18n._("Setup Required")}
            </p>
            <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-1">
              {availableConnectorID === "MCP_CONNECTOR_TM_CLOUD"
                ? i18n._("Please login to use TypingMind Cloud connector.")
                : i18n._("Please setup your private MCP connector before connecting.")}
            </p>
          </div>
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
              <div className="flex items-center gap-2">
                <CloudIcon className="w-4 h-4" />
                <span>
                  <Trans id="Login" />
                </span>
              </div>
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
              <Trans id="Setup" />
            </ThemedButton>
          ) : null}
        </div>
      </div>
    );
  return null;
}

interface ConnectorDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onSelect: (value: { connectorID: string; rememberChoice: boolean }) => void;
  currentConnectorID: string;
}

export function ConnectorDialog({
  open,
  setOpen,
  onSelect,
  currentConnectorID,
}: ConnectorDialogProps) {
  const { getAvailableConnectors } = useMcpClients();
  const { savedMCPConnectorDetails } = useMcpConnector();
  const { cloudTokenPayload } = useCloudToken();
  const availableConnectors = getAvailableConnectors();
  const [availableConnectorID, setAvailableConnectorID] = useState(currentConnectorID || null);
  const [rememberChoice, setRememberChoice] = useState(false);
  const [statusByConnectorID, setStatusByConnectorID] = useState<Record<string, any>>({});
  const [checkingByConnectorID, setCheckingByConnectorID] = useState<Record<string, any>>({});
  const [showMcpSetupPanel, setShowMcpSetupPanel] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const loadConnectors = useCallback(async () => {
    const availableConnectors = getAvailableConnectors();
    const statuses: Record<string, any> = {};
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
  const checkConnectorStatus = useCallback(
    async (openedConnector: {
      id: string;
      name: string;
      description: string;
      fetchFn: typeof fetch;
      getReadyStatus: () => Promise<any>;
    }) => {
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
    },
    [],
  );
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
  const recheckConnector = async (
    event: MouseEvent<HTMLButtonElement>,
    availableConnector: {
      id: string;
      name: string;
      description: string;
      fetchFn: typeof fetch;
      getReadyStatus: () => Promise<any>;
    },
  ) => {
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
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[350px]">
            <Button
              className="flex items-center text-gray-600 dark:text-gray-400 gap-2 transition-colors mb-4 hover:text-gray-900 dark:hover:text-gray-100"
              data-element-id="mcp-connector-login-back-button"
              onClick={() => setIsLoading(false)}
            >
              <ChevronLeftIcon className="w-4 h-4" />
              <span className="text-sm">
                <Trans id="Back" />
              </span>
            </Button>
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
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-center mb-4">
            <h2 className="text-center text-xl font-bold">
              <Trans id="Select MCP Connector" />
            </h2>
          </div>
          <div className="mb-6">
            <div className="flex items-start justify-center gap-3 sm:gap-6">
              <ConnectorDeviceColumn>
                <ConnectorDeviceTile className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
                  <SidebarLayoutIcon className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" />
                </ConnectorDeviceTile>
                <ConnectorDeviceLabel>
                  <Trans id="Your Device" />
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
                  <DisconnectedPlugIcon className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 dark:text-purple-400" />
                </ConnectorTile>
                <ConnectorDeviceLabel>
                  <Trans id="MCP Connector" />
                </ConnectorDeviceLabel>
              </ConnectorDeviceColumn>
              <ConnectorLinkLine>
                <ServerConnectorLine>
                  <ConnectorArrowStart />
                  <ConnectorArrowEnd />
                </ServerConnectorLine>
              </ConnectorLinkLine>
              <ConnectorDeviceColumn>
                <ConnectorDeviceTile className="border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20">
                  <CloudOutlineIcon className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400" />
                </ConnectorDeviceTile>
                <ConnectorDeviceLabel>
                  <Trans id="Remote MCP Servers" />
                </ConnectorDeviceLabel>
              </ConnectorDeviceColumn>
            </div>
          </div>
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
          <div className="mb-6">
            <LabeledCheckbox
              data-element-id="mcp-connector-remember-checkbox"
              checked={rememberChoice}
              onChange={(event) => setRememberChoice(event.target.checked)}
              label={i18n._("Remember this choice for all future connections")}
              labelClassName="text-sm"
            />
          </div>
          <div className="flex gap-3 justify-end">
            <ThemedButton
              data-element-id="mcp-connector-cancel-button"
              theme="slate"
              onClick={closeDialog}
              className="px-6"
            >
              <Trans id="Cancel" />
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
              <Trans id="Select Connector" />
            </ThemedButton>
          </div>
        </div>
      )}
    </AppDialog>
  );
}

function ServerConnectorLine(props: ComponentProps<"div">) {
  return <div className="flex-1 relative h-px bg-gray-300 dark:bg-gray-600" {...props} />;
}

function ConnectorTile(props: ComponentProps<"div">) {
  return (
    <div
      className="h-14 w-14 flex items-center justify-center p-3 rounded-lg border flex-shrink-0 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 sm:w-16 sm:h-16"
      {...props}
    />
  );
}

function ConnectorConnectedText(props: ComponentProps<"p">) {
  return <p className="text-sm font-medium text-green-900 dark:text-green-100" {...props} />;
}

function PrivateConnectorNote(props: ComponentProps<"p">) {
  return <p className="text-xs text-green-700 dark:text-green-300 mt-1" {...props} />;
}
