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
import { joinClassNames } from "../../ChatUtilities.jsx";
import { CloudLoginForm } from "../../account/CloudLoginForm.jsx";
import { McpSetupPanel } from "../McpSetupPanel.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { CloudTokenHook } from "../../account/CloudTokenHook.jsx";
import { useMcpConnector } from "../McpConnectorProvider.jsx";
import { OAuthClient } from "../OAuthClient.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { GreenBanner } from "../../components/common/GreenBanner.jsx";
export function ConnectorDialog({
  open,
  setOpen,
  onSelect,
  currentConnectorID,
}) {
  let { getAvailableConnectors } = OAuthClient(),
    { savedMCPConnectorDetails } = useMcpConnector(),
    { cloudTokenPayload } = CloudTokenHook(),
    availableConnectors = getAvailableConnectors(),
    [state, setState] = React.useState(currentConnectorID || null),
    [isChecked, setIsChecked] = React.useState(false),
    [record, setRecord] = React.useState({}),
    [record2, setRecord2] = React.useState({}),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    callback = React.useCallback(async () => {
      let availableConnectors2 = getAvailableConnectors(),
        options = {};
      for (let item of availableConnectors2)
        try {
          options[item.id] = "checking";
          setRecord({
            ...options,
          });
          let value = await item.getReadyStatus();
          options[item.id] = value ? "ready" : "not-ready";
          setRecord({
            ...options,
          });
        } catch (error) {
          console.error(`Error checking status for ${item.id}:`, error);
          options[item.id] = "not-ready";
          setRecord({
            ...options,
          });
        }
    }, [getAvailableConnectors]),
    callback2 = React.useCallback(async (value) => {
      try {
        setRecord((previousRecord) => ({
          ...previousRecord,
          [value.id]: "checking",
        }));
        await new Promise((resolve) => setTimeout(resolve, 1e3));
        let value2 = await value.getReadyStatus();
        setRecord((previousRecord) => ({
          ...previousRecord,
          [value.id]: value2 ? "ready" : "not-ready",
        }));
      } catch (error) {
        console.error(`Error checking status for ${value.id}:`, error);
        setRecord((previousRecord) => ({
          ...previousRecord,
          [value.id]: "not-ready",
        }));
      }
    }, []);
  React.useEffect(() => {
    if (open) {
      setState(currentConnectorID || null);
      setIsChecked(false);
      setFlag(false);
      setFlag2(false);
      callback();
    } else {
      setRecord({});
      setRecord2({});
      setFlag(false);
      setFlag2(false);
    }
  }, [open, currentConnectorID, callback]);
  let callback3 = async (event, value) => {
      event.stopPropagation();
      setRecord2((previousRecord2) => ({
        ...previousRecord2,
        [value.id]: true,
      }));
      setRecord((previousRecord) => ({
        ...previousRecord,
        [value.id]: "checking",
      }));
      let amount = +Math.random() + 0.5;
      await new Promise((resolve) => setTimeout(resolve, 1e3 * amount));
      await callback2(value);
      setRecord2((previousRecord2) => ({
        ...previousRecord2,
        [value.id]: false,
      }));
    },
    email = cloudTokenPayload?.user?.email,
    value3 = (() => {
      if (!savedMCPConnectorDetails?.url) return null;
      try {
        let uRL = new URL(savedMCPConnectorDetails.url),
          hostname = uRL.hostname,
          port = uRL.port || (uRL.protocol === "https:" ? "443" : "80");
        return `${hostname}:${port}`;
      } catch {
        return savedMCPConnectorDetails.url;
      }
    })(),
    helper = () => {
      setOpen(false);
      setState(null);
      setIsChecked(false);
    };
  return (
    <AppDialog
      data-element-id="mcp-connector-dialog"
      position="top"
      open={open}
      setOpen={helper}
      wide2={true}
      showCloseButton={false}
    >
      {flag ? (
        <McpSetupPanel
          onDoneClick={async () => {
            setFlag(false);
            let found = availableConnectors.find(
              (availableConnector) =>
                availableConnector.id === "MCP_CONNECTOR_PRIVATE",
            );
            found && (await callback2(found));
          }}
        />
      ) : flag2 ? (
        <Stack layout="column" align="center">
          <div className="w-full max-w-[350px]">
            <button
              data-element-id="mcp-connector-login-back-button"
              onClick={() => setFlag2(false)}
              className="flex items-center gap-2 mb-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              <ChevronLeftIcon className="w-4 h-4" />
              <Text scale="sm">
                <Trans id="iH8pgl" />
              </Text>
            </button>
            <CloudLoginForm
              onLoggedIn={async () => {
                setFlag2(false);
                let found = availableConnectors.find(
                  (availableConnector) =>
                    availableConnector.id === "MCP_CONNECTOR_TM_CLOUD",
                );
                found && (await callback2(found));
              }}
            />
          </div>
        </Stack>
      ) : (
        <div>
          <Stack layout="row" align="center" justify="center" mb="4">
            <Text as="h2" scale="xl" weight="bold" layout="center">
              <Trans id="vjLwPu" />
            </Text>
          </Stack>
          <Stack mb="6">
            <Stack
              layout="row"
              align="start"
              justify="center"
              gap="3"
              gapSm="6"
            >
              <Stack
                layout="column"
                align="center"
                gap="2"
                grow
                className="max-w-[120px]"
              >
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0">
                  <SidebarLayoutIcon className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <Text
                  scale="xs"
                  className="text-gray-600 dark:text-gray-400"
                  weight="medium"
                  layout="center"
                >
                  <Trans id="kv2GrU" />
                </Text>
              </Stack>
              <div className="flex items-center text-gray-400 dark:text-gray-500 flex-1 min-w-0 px-2 self-start pt-[28px] sm:pt-[32px]">
                <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600 relative">
                  <div className="absolute start-0 top-1/2 -translate-y-1/2 w-0 h-0 border-e-[6px] border-e-gray-400 dark:border-e-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
                  <div className="absolute end-0 top-1/2 -translate-y-1/2 w-0 h-0 border-s-[6px] border-s-gray-400 dark:border-s-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
                </div>
              </div>
              <Stack
                layout="column"
                align="center"
                gap="2"
                grow
                className="max-w-[120px]"
              >
                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0">
                  <DisconnectedPlugIcon className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 dark:text-purple-400" />
                </div>
                <Text
                  scale="xs"
                  className="text-gray-600 dark:text-gray-400"
                  weight="medium"
                  layout="center"
                >
                  <Trans id="wIGJyX" />
                </Text>
              </Stack>
              <div className="flex items-center text-gray-400 dark:text-gray-500 flex-1 min-w-0 px-2 self-start pt-[28px] sm:pt-[32px]">
                <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600 relative">
                  <div className="absolute start-0 top-1/2 -translate-y-1/2 w-0 h-0 border-e-[6px] border-e-gray-400 dark:border-e-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
                  <div className="absolute end-0 top-1/2 -translate-y-1/2 w-0 h-0 border-s-[6px] border-s-gray-400 dark:border-s-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
                </div>
              </div>
              <Stack
                layout="column"
                align="center"
                gap="2"
                grow
                className="max-w-[120px]"
              >
                <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0">
                  <CloudOutlineIcon className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400" />
                </div>
                <Text
                  scale="xs"
                  className="text-gray-600 dark:text-gray-400"
                  weight="medium"
                  layout="center"
                >
                  <Trans id="9NBDhx" />
                </Text>
              </Stack>
            </Stack>
          </Stack>
          <Stack space="3" mb="6">
            {availableConnectors.map((availableConnector) => (
              <Button
                data-element-id="mcp-connector-item"
                data-element-key={availableConnector.id}
                onClick={() => setState(availableConnector.id)}
                rounded="lg"
                fullWidth
                transition="all"
                align="start"
                className={joinClassNames(
                  "p-4 border-2",
                  state === availableConnector.id
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600",
                )}
                key={availableConnector.id}
              >
                <Stack
                  layout="column"
                  responsiveRow
                  className="sm:items-start"
                  gap="3"
                >
                  <Stack
                    layout="row"
                    align="center"
                    justify="center"
                    rounded="full"
                    mt="0.5"
                    shrinkNone
                    className={joinClassNames(
                      "w-5 h-5 border-2",
                      state === availableConnector.id
                        ? "border-blue-500 bg-blue-500"
                        : "border-gray-400 dark:border-gray-500",
                    )}
                  >
                    {state === availableConnector.id ? (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    ) : null}
                  </Stack>
                  <Stack
                    grow
                    layout="column"
                    responsiveRow
                    className="sm:items-start sm:justify-between"
                    gap="2"
                    gapSm="3"
                  >
                    <Stack grow>
                      <Stack
                        layout="row"
                        align="center"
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
                      </Stack>
                      {availableConnector.description ? (
                        <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          {availableConnector.description}
                        </div>
                      ) : null}
                    </Stack>
                    {record[availableConnector.id] ? (
                      <Stack layout="row" align="center" gap="2" shrinkNone>
                        {record[availableConnector.id] === "checking" ? (
                          <ReactJsxRuntime.Fragment>
                            <LoadingSpinner className="w-3 h-3 text-gray-400" />
                            <span className="text-xs text-gray-600 dark:text-gray-400">
                              <Trans id="pWT04I" />
                            </span>
                          </ReactJsxRuntime.Fragment>
                        ) : record[availableConnector.id] === "ready" ? (
                          <ReactJsxRuntime.Fragment>
                            <Button
                              data-element-id="mcp-connector-refresh-button"
                              onClick={(event) =>
                                callback3(event, availableConnector)
                              }
                              disabled={record2[availableConnector.id]}
                              rounded="md"
                              focusRing
                              transition="colors"
                              padding="icon"
                              className={joinClassNames(
                                "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:ring-gray-500",
                                record2[availableConnector.id] &&
                                  "opacity-50 cursor-not-allowed",
                              )}
                              title={i18n._({
                                id: "pTGa_J",
                              })}
                            >
                              <RefreshIcon
                                className={joinClassNames(
                                  "w-3 h-3",
                                  record2[availableConnector.id] &&
                                    "animate-spin",
                                )}
                              />
                            </Button>
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <Text
                              scale="xs"
                              tone="success"
                              className="dark:text-green-400"
                              weight="medium"
                            >
                              <Trans id="oXOSPE" />
                            </Text>
                          </ReactJsxRuntime.Fragment>
                        ) : record[availableConnector.id] === "not-ready" ? (
                          <ReactJsxRuntime.Fragment>
                            <Button
                              data-element-id="mcp-connector-refresh-button"
                              onClick={(event) =>
                                callback3(event, availableConnector)
                              }
                              disabled={record2[availableConnector.id]}
                              rounded="md"
                              focusRing
                              transition="colors"
                              padding="icon"
                              className={joinClassNames(
                                "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:ring-gray-500",
                                record2[availableConnector.id] &&
                                  "opacity-50 cursor-not-allowed",
                              )}
                              title={i18n._({
                                id: "pTGa_J",
                              })}
                            >
                              <RefreshIcon
                                className={joinClassNames(
                                  "w-3 h-3",
                                  record2[availableConnector.id] &&
                                    "animate-spin",
                                )}
                              />
                            </Button>
                            <div className="w-3 h-3 rounded-full bg-gray-400" />
                            <Text
                              scale="xs"
                              className="text-yellow-600 dark:text-yellow-400"
                              weight="medium"
                            >
                              <Trans id="rrvhQC" />
                            </Text>
                          </ReactJsxRuntime.Fragment>
                        ) : null}
                      </Stack>
                    ) : null}
                  </Stack>
                </Stack>
              </Button>
            ))}
          </Stack>
          {state === "MCP_CONNECTOR_TM_CLOUD" &&
          record[state] === "ready" &&
          cloudTokenPayload?.user?.email ? (
            <GreenBanner>
              <div>
                <Text
                  as="p"
                  scale="sm"
                  weight="medium"
                  className="text-green-900 dark:text-green-100"
                >
                  <Trans
                    id="jm8fwM"
                    values={{
                      cloudUserEmail: email,
                    }}
                    components={{
                      0: <span className="font-mono" />,
                    }}
                  />
                </Text>
                <Text
                  as="p"
                  scale="xs"
                  className="text-green-700 dark:text-green-300"
                  mt="1"
                >
                  <Trans id="yiqGVh" />
                </Text>
              </div>
            </GreenBanner>
          ) : state === "MCP_CONNECTOR_PRIVATE" &&
            record[state] === "ready" &&
            savedMCPConnectorDetails?.url ? (
            <GreenBanner>
              <div>
                <Text
                  as="p"
                  scale="sm"
                  weight="medium"
                  className="text-green-900 dark:text-green-100"
                >
                  <Trans
                    id="esxpva"
                    values={{
                      privateConnectorAddress: value3,
                    }}
                    components={{
                      0: (
                        <button
                          data-element-id="mcp-connector-private-setup-link-button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setFlag(true);
                          }}
                          className="font-mono underline hover:text-green-800 dark:hover:text-green-200 transition-colors"
                        />
                      ),
                    }}
                  />
                </Text>
                <Text
                  as="p"
                  scale="xs"
                  className="text-green-700 dark:text-green-300"
                  mt="1"
                >
                  <Trans id="Z2tX7W" />
                </Text>
              </div>
            </GreenBanner>
          ) : state && record[state] === "not-ready" ? (
            <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <Stack layout="row" align="center" justify="between" gap="4">
                <Stack grow>
                  <Text
                    as="p"
                    scale="sm"
                    weight="medium"
                    className="text-yellow-900 dark:text-yellow-100"
                  >
                    {state === "MCP_CONNECTOR_TM_CLOUD"
                      ? i18n._({
                          id: "SYIxS6",
                        })
                      : i18n._({
                          id: "rrvhQC",
                        })}
                  </Text>
                  <Text
                    as="p"
                    scale="xs"
                    className="text-yellow-700 dark:text-yellow-300"
                    mt="1"
                  >
                    {state === "MCP_CONNECTOR_TM_CLOUD"
                      ? i18n._({
                          id: "D1RVvv",
                        })
                      : i18n._({
                          id: "iGmdso",
                        })}
                  </Text>
                </Stack>
                {state === "MCP_CONNECTOR_TM_CLOUD" ? (
                  <ThemedButton
                    data-element-id="mcp-connector-login-button"
                    theme="blue"
                    onClick={(event) => {
                      event.stopPropagation();
                      setFlag2(true);
                    }}
                    className="px-6"
                  >
                    <Stack layout="row" align="center" gap="2">
                      <CloudIcon className="w-4 h-4" />
                      <span>
                        <Trans id="z0t9bb" />
                      </span>
                    </Stack>
                  </ThemedButton>
                ) : state === "MCP_CONNECTOR_PRIVATE" ? (
                  <ThemedButton
                    data-element-id="mcp-connector-private-setup-button"
                    theme="slate"
                    onClick={(event) => {
                      event.stopPropagation();
                      setFlag(true);
                    }}
                    className="px-6"
                  >
                    <Trans id="RDjuBN" />
                  </ThemedButton>
                ) : null}
              </Stack>
            </div>
          ) : null}
          <Stack mb="6">
            <LabeledCheckbox
              data-element-id="mcp-connector-remember-checkbox"
              checked={isChecked}
              onChange={(event) => setIsChecked(event.target.checked)}
              label={i18n._({
                id: "18_9zf",
              })}
              labelClassName="text-sm"
            />
          </Stack>
          <Stack layout="row" gap="3" justify="end">
            <ThemedButton
              data-element-id="mcp-connector-cancel-button"
              theme="slate"
              onClick={helper}
              className="px-6"
            >
              <Trans id="dEgA5A" />
            </ThemedButton>
            <ThemedButton
              data-element-id="mcp-connector-select-button"
              theme="blue"
              onClick={() => {
                if (state) {
                  onSelect({
                    connectorID: state,
                    rememberChoice: isChecked,
                  });
                  setOpen(false);
                  setState(null);
                  setIsChecked(false);
                }
              }}
              disabled={!state || record[state] !== "ready"}
              className="px-6"
            >
              <Trans id="ojBKr2" />
            </ThemedButton>
          </Stack>
        </div>
      )}
    </AppDialog>
  );
}
