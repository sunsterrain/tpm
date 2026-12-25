import { LabeledCheckbox } from "../../ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { CloudOutlineIcon } from "../../icons/CloudOutlineIcon.jsx";
import { DisconnectedPlugIcon } from "../../icons/DisconnectedPlugIcon.jsx";
import { SidebarLayoutIcon } from "../../icons/SidebarLayoutIcon.jsx";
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
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { IconButton } from "../../components/ui/IconButton.jsx";
import { GreenBanner } from "../../components/common/GreenBanner.jsx";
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
      wide2={true}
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
            <button
              data-element-id="mcp-connector-login-back-button"
              onClick={() => setIsLoading(false)}
              className="flex items-center gap-2 mb-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              <ChevronLeftIcon className="w-4 h-4" />
              <Text scale="sm">
                <Trans id="iH8pgl" /* Back */ />
              </Text>
            </button>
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
            <Row align="start" justify="center" gap="3" gapSm="6">
              <Column align="center" gap="2" grow className="max-w-[120px]">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0">
                  <SidebarLayoutIcon className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <Text
                  scale="xs"
                  className="text-gray-600 dark:text-gray-400"
                  weight="medium"
                  layout="center"
                >
                  <Trans id="kv2GrU" /* Your Device */ />
                </Text>
              </Column>
              <div className="flex items-center text-gray-400 dark:text-gray-500 flex-1 min-w-0 px-2 self-start pt-[28px] sm:pt-[32px]">
                <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600 relative">
                  <div className="absolute start-0 top-1/2 -translate-y-1/2 w-0 h-0 border-e-[6px] border-e-gray-400 dark:border-e-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
                  <div className="absolute end-0 top-1/2 -translate-y-1/2 w-0 h-0 border-s-[6px] border-s-gray-400 dark:border-s-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
                </div>
              </div>
              <Column align="center" gap="2" grow className="max-w-[120px]">
                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0">
                  <DisconnectedPlugIcon className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 dark:text-purple-400" />
                </div>
                <Text
                  scale="xs"
                  className="text-gray-600 dark:text-gray-400"
                  weight="medium"
                  layout="center"
                >
                  <Trans id="wIGJyX" /* MCP Connector */ />
                </Text>
              </Column>
              <div className="flex items-center text-gray-400 dark:text-gray-500 flex-1 min-w-0 px-2 self-start pt-[28px] sm:pt-[32px]">
                <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600 relative">
                  <div className="absolute start-0 top-1/2 -translate-y-1/2 w-0 h-0 border-e-[6px] border-e-gray-400 dark:border-e-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
                  <div className="absolute end-0 top-1/2 -translate-y-1/2 w-0 h-0 border-s-[6px] border-s-gray-400 dark:border-s-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
                </div>
              </div>
              <Column align="center" gap="2" grow className="max-w-[120px]">
                <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0">
                  <CloudOutlineIcon className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400" />
                </div>
                <Text
                  scale="xs"
                  className="text-gray-600 dark:text-gray-400"
                  weight="medium"
                  layout="center"
                >
                  <Trans id="9NBDhx" /* Remote MCP Servers */ />
                </Text>
              </Column>
            </Row>
          </Stack>
          <Stack space="3" mb="6">
            {availableConnectors.map((availableConnector) => (
              <Button
                data-element-id="mcp-connector-item"
                data-element-key={availableConnector.id}
                onClick={() => setAvailableConnectorID(availableConnector.id)}
                rounded="lg"
                fullWidth
                transition="all"
                align="start"
                className={joinClassNames(
                  "p-4 border-2",
                  availableConnectorID === availableConnector.id
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600",
                )}
                key={availableConnector.id}
              >
                <Column responsiveRow className="sm:items-start" gap="3">
                  <CenteredRow
                    rounded="full"
                    mt="0.5"
                    shrinkNone
                    className={joinClassNames(
                      "w-5 h-5 border-2",
                      availableConnectorID === availableConnector.id
                        ? "border-blue-500 bg-blue-500"
                        : "border-gray-400 dark:border-gray-500",
                    )}
                  >
                    {availableConnectorID === availableConnector.id ? (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    ) : null}
                  </CenteredRow>
                  <Column
                    grow
                    responsiveRow
                    className="sm:items-start sm:justify-between"
                    gap="2"
                    gapSm="3"
                  >
                    <Stack grow>
                      <Row
                        gap="2"
                        weight="semibold"
                        className="text-gray-900 dark:text-white"
                      >
                        {availableConnector.id === "MCP_CONNECTOR_TM_CLOUD" ? (
                          <CloudIcon className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        ) : availableConnector.id ===
                          "MCP_CONNECTOR_PRIVATE" ? (
                          <DisconnectedPlugIcon className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                        ) : null}
                        <span>{availableConnector.name}</span>
                      </Row>
                      {availableConnector.description ? (
                        <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          {availableConnector.description}
                        </div>
                      ) : null}
                    </Stack>
                    {statusByConnectorID[availableConnector.id] ? (
                      <Row gap="2" shrinkNone>
                        {statusByConnectorID[availableConnector.id] ===
                        "checking" ? (
                          <>
                            <LoadingSpinner className="w-3 h-3 text-gray-400" />
                            <span className="text-xs text-gray-600 dark:text-gray-400">
                              <Trans id="pWT04I" /* Checking... */ />
                            </span>
                          </>
                        ) : statusByConnectorID[availableConnector.id] ===
                          "ready" ? (
                          <>
                            <IconButton
                              data-element-id="mcp-connector-refresh-button"
                              onClick={(event) =>
                                recheckConnector(event, availableConnector)
                              }
                              disabled={
                                checkingByConnectorID[availableConnector.id]
                              }
                              rounded="md"
                              focusRing
                              transition="colors"
                              padding="icon"
                              className={joinClassNames(
                                "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:ring-gray-500",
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
                            </IconButton>
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <Text
                              scale="xs"
                              tone="success"
                              className="dark:text-green-400"
                              weight="medium"
                            >
                              <Trans id="oXOSPE" /* Online */ />
                            </Text>
                          </>
                        ) : statusByConnectorID[availableConnector.id] ===
                          "not-ready" ? (
                          <>
                            <IconButton
                              data-element-id="mcp-connector-refresh-button"
                              onClick={(event) =>
                                recheckConnector(event, availableConnector)
                              }
                              disabled={
                                checkingByConnectorID[availableConnector.id]
                              }
                              rounded="md"
                              focusRing
                              transition="colors"
                              padding="icon"
                              className={joinClassNames(
                                "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:ring-gray-500",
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
                            </IconButton>
                            <div className="w-3 h-3 rounded-full bg-gray-400" />
                            <Text
                              scale="xs"
                              className="text-yellow-600 dark:text-yellow-400"
                              weight="medium"
                            >
                              <Trans id="rrvhQC" /* Setup Required */ />
                            </Text>
                          </>
                        ) : null}
                      </Row>
                    ) : null}
                  </Column>
                </Column>
              </Button>
            ))}
          </Stack>
          {availableConnectorID === "MCP_CONNECTOR_TM_CLOUD" &&
          statusByConnectorID[availableConnectorID] === "ready" &&
          cloudTokenPayload?.user?.email ? (
            <GreenBanner>
              <div>
                <Paragraph
                  scale="sm"
                  weight="medium"
                  className="text-green-900 dark:text-green-100"
                >
                  <Trans
                    id="jm8fwM"
                    /* Logged in as <0>{cloudUserEmail}</0> */ values={{
                      cloudUserEmail: email,
                    }}
                    components={{
                      0: <span className="font-mono" />,
                    }}
                  />
                </Paragraph>
                <Paragraph
                  scale="xs"
                  className="text-green-700 dark:text-green-300"
                  mt="1"
                >
                  <Trans
                    id="yiqGVh" /* Your MCP requests will be routed through TypingMind Cloud. */
                  />
                </Paragraph>
              </div>
            </GreenBanner>
          ) : availableConnectorID === "MCP_CONNECTOR_PRIVATE" &&
            statusByConnectorID[availableConnectorID] === "ready" &&
            savedMCPConnectorDetails?.url ? (
            <GreenBanner>
              <div>
                <Paragraph
                  scale="sm"
                  weight="medium"
                  className="text-green-900 dark:text-green-100"
                >
                  <Trans
                    id="esxpva"
                    /* Connected to <0>{privateConnectorAddress}</0> */ values={{
                      privateConnectorAddress,
                    }}
                    components={{
                      0: (
                        <button
                          data-element-id="mcp-connector-private-setup-link-button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setShowMcpSetupPanel(true);
                          }}
                          className="font-mono underline hover:text-green-800 dark:hover:text-green-200 transition-colors"
                        />
                      ),
                    }}
                  />
                </Paragraph>
                <Paragraph
                  scale="xs"
                  className="text-green-700 dark:text-green-300"
                  mt="1"
                >
                  <Trans
                    id="Z2tX7W" /* Your MCP requests will be routed through your private connector. */
                  />
                </Paragraph>
              </div>
            </GreenBanner>
          ) : availableConnectorID &&
            statusByConnectorID[availableConnectorID] === "not-ready" ? (
            <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <SplitRow gap="4">
                <Stack grow>
                  <Paragraph
                    scale="sm"
                    weight="medium"
                    className="text-yellow-900 dark:text-yellow-100"
                  >
                    {availableConnectorID === "MCP_CONNECTOR_TM_CLOUD"
                      ? i18n._({
                          id: "SYIxS6" /* Login Required */,
                        })
                      : i18n._({
                          id: "rrvhQC" /* Setup Required */,
                        })}
                  </Paragraph>
                  <Paragraph
                    scale="xs"
                    className="text-yellow-700 dark:text-yellow-300"
                    mt="1"
                  >
                    {availableConnectorID === "MCP_CONNECTOR_TM_CLOUD"
                      ? i18n._({
                          id: "D1RVvv" /* Please login to use TypingMind Cloud connector. */,
                        })
                      : i18n._({
                          id: "iGmdso" /* Please setup your private MCP connector before connecting. */,
                        })}
                  </Paragraph>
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
            </div>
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
