import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { HammerIcon } from "../icons/HammerIcon.jsx";
import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { WifiIcon } from "../icons/WifiIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import {
  useDraftMCPServersJSON,
  mcpServersConfigExample,
} from "../SettingsPanel.jsx";
import { MagicWandIcon, RefreshIcon } from "../ChatStorage.jsx";
import { tryParseJson } from "../ChatUtilities.jsx";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.jsx";
import { useMcpConnector } from "../plugins/McpConnectorProvider.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { GrayCaption } from "../components/common/GrayCaption.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function McpServersSetupConnectorButton({
  onSetupConnector,
  onPluginShortcutClick,
}) {
  const {
    savedMCPServersJSON,
    setSavedMCPServersJSON,
    startServers,
    loadServers,
    mcpServers,
    stopServer,
    mcpAsPlugins,
    savedMCPConnectorDetails,
  } = useMcpConnector();
  const [draftMCPServersJSON, setDraftMCPServersJSON] =
    useDraftMCPServersJSON(savedMCPServersJSON);
  const { allPlugins } = useAvailablePlugins();
  const [savedMCPServersJSON2] = useState(savedMCPServersJSON);
  const [text, setText] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [showSplitRow, setShowSplitRow] = useState(false);
  const getMcpServerKeySet = useMemo(
    () =>
      new Set(Object.keys(tryParseJson(savedMCPServersJSON)?.mcpServers || {})),
    [savedMCPServersJSON],
  );
  const _ = useMemo(
    () =>
      mcpServers.filter((mcpServer) => getMcpServerKeySet.has(mcpServer.id)),
    [mcpServers, getMcpServerKeySet],
  );
  useMountEffect(() => {
    handleThemedButtonClick();
  });
  const handleThemedButtonClick = async (draftMCPServersJSON) => {
    setIsDisabled(true);
    setText("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await startServers(draftMCPServersJSON);
      loadServers();
    } catch (error) {
      console.error(error);
      const { message } = error;
      setText(
        i18n._({
          id: "Ma08jC" /* Unable to connect to MCP servers: {message} */,
          values: {
            message,
          },
        }),
      );
    } finally {
      setIsDisabled(false);
    }
  };
  const handleClick = async () => {
    if (!draftMCPServersJSON) {
      setSavedMCPServersJSON(draftMCPServersJSON);
      setShowSplitRow(false);
      handleThemedButtonClick();
      return;
    }
    setIsDisabled(true);
    setText("");
    try {
      JSON.parse(draftMCPServersJSON);
      try {
        const mcpServers = tryParseJson(savedMCPServersJSON)?.mcpServers || {};
        const mcpServers3 = tryParseJson(draftMCPServersJSON)?.mcpServers || {};
        const filtered = Object.keys(mcpServers).filter(
          (mcpServerKey) => !Object.keys(mcpServers3).includes(mcpServerKey),
        );
        try {
          await Promise.all(filtered.map((item) => stopServer(item)));
        } catch (error) {}
        await handleThemedButtonClick(draftMCPServersJSON);
        setSavedMCPServersJSON(draftMCPServersJSON);
        setShowSplitRow(false);
      } catch (error) {
        console.error("save server error", error);
        setText(error.message);
      }
    } catch (error) {
      console.log(error.message);
      const { message } = error;
      setText(
        i18n._({
          id: "-8_yEM" /* Invalid JSON format: {message} */,
          values: {
            message,
          },
        }),
      );
    } finally {
      setIsDisabled(false);
    }
  };
  const url = savedMCPConnectorDetails?.url;
  const handleClick2 = async () => {
    setShowSplitRow(false);
    setText("");
    setDraftMCPServersJSON(savedMCPServersJSON);
  };
  return (
    <Column align="start" justify="start" gap="4" className="grow">
      {showSplitRow ? (
        <SplitRow gap="2" fullWidth>
          <div>
            <ThemedButton
              data-element-id="mcp-servers-setup-connector-button"
              theme="slate"
              disabled={isDisabled}
              onClick={onSetupConnector}
            >
              <WifiIcon className="w-4 h-4" />
              <Trans id="cJN_mG" /* Setup Connector */ />
            </ThemedButton>
          </div>
          <Row justify="end" gap="2">
            <ThemedButton
              data-element-id="mcp-servers-cancel-button"
              theme="red"
              disabled={isDisabled}
              onClick={handleClick2}
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="dEgA5A" /* Cancel */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="mcp-servers-save-button"
              disabled={isDisabled}
              onClick={handleClick}
            >
              {isDisabled ? (
                <LoadingSpinner />
              ) : (
                <CheckIcon className="w-4 h-4" />
              )}
              <Trans id="IUwGEM" /* Save Changes */ />
            </ThemedButton>
          </Row>
        </SplitRow>
      ) : (
        <SplitRow gap="2" fullWidth>
          <Stack shrinkNone>
            {text ? (
              <ThemedButton
                data-element-id="mcp-servers-setup-connector-button"
                theme="slate"
                disabled={isDisabled}
                onClick={onSetupConnector}
              >
                <WifiIcon className="w-4 h-4 text-red-500" />
                <Trans id="cJN_mG" /* Setup Connector */ />
              </ThemedButton>
            ) : null}
          </Stack>
          <Row justify="end" gap="2" fullWidth>
            <ThemedButton
              data-element-id="mcp-servers-refresh-button"
              disabled={isDisabled}
              onClick={() => handleThemedButtonClick()}
              theme="slate"
            >
              <RefreshIcon
                className={joinClassNames(
                  "w-4 h-4",
                  isDisabled && "animate-spin",
                )}
              />
              <Trans id="lCF0wC" /* Refresh */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="mcp-servers-edit-button"
              disabled={isDisabled}
              onClick={() => {
                setShowSplitRow(true);
              }}
              theme="slate"
            >
              <EditPencilIcon className="w-4 h-4" />
              <Trans id="OxG7d7" /* Edit Servers */ />
            </ThemedButton>
          </Row>
        </SplitRow>
      )}
      {!savedMCPServersJSON2 && showSplitRow ? (
        <LinkButton
          data-element-id="mcp-servers-example-button"
          onClick={() => {
            setDraftMCPServersJSON(mcpServersConfigExample);
          }}
          weight="semibold"
        >
          <Trans id="rBufMP" /* Use an example server list */ />
        </LinkButton>
      ) : null}
      {text ? (
        <Stack className="text-red-500" textSize="sm" fullWidth>
          {text}
        </Stack>
      ) : null}
      {showSplitRow ? (
        <Stack position="relative" fullWidth fullHeight>
          <button
            data-element-id="mcp-servers-format-json-button"
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "7NUdYt" /* Format JSON */,
            })}
            onClick={() => {
              try {
                const parsed = JSON.parse(draftMCPServersJSON);
                const json = JSON.stringify(parsed, null, 2);
                setDraftMCPServersJSON(json);
                setText("");
              } catch (error) {
                const { message } = error;
                setText(
                  i18n._({
                    id: "-8_yEM" /* Invalid JSON format: {message} */,
                    values: {
                      message,
                    },
                  }),
                );
              }
            }}
            className="absolute end-2 top-2 text-slate-800 dark:text-white ms-2 p-2 bg-white shadow rounded-md inline-flex items-center justify-center hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-sm active:bg-slate-200 dark:active:bg-slate-700 gap-2"
          >
            <MagicWandIcon className="w-4 h-4" />
          </button>
          <textarea
            data-element-id="mcp-servers-json-textarea"
            rows={15}
            disabled={isDisabled}
            className={joinClassNames(
              "bg-slate-100 dark:bg-white/10 placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl w-full font-mono text-sm py-4 h-full disabled:text-slate-500",
              text ? "text-red-500" : "text-slate-900 dark:text-white",
            )}
            placeholder={mcpServersConfigExample}
            value={draftMCPServersJSON}
            onChange={(event) => {
              setDraftMCPServersJSON(event.target.value);
              setText("");
            }}
          />
        </Stack>
      ) : (
        <Stack
          fullWidth
          position="relative"
          fullHeight
          className={joinClassNames(
            isDisabled ? "opacity-50 pointer-events-none " : "",
          )}
        >
          <Stack space="2">
            {_.length === 0 ? (
              <div className="text-slate-500 text-sm w-full p-4 text-center border-2 border-slate-300 border-dashed rounded-lg dark:bg-white/10 dark:border-slate-600">
                <Trans
                  id="lVU8r2" /* No MCP active servers. Click Edit Servers to add one. */
                />
              </div>
            ) : (
              <SplitRow gap="2" wrapItems>
                <Row justify="start" gap="2">
                  <div>
                    <Trans
                      id="YRCl6R" /* Active MCP servers will show up in */
                    />
                  </div>
                  <IconButton
                    data-element-id="mcp-servers-plugins-shortcut-button"
                    onClick={onPluginShortcutClick}
                    layout="inlineRow"
                    className="justify-start"
                    gap="2"
                    rounded="xl"
                    extraClassName="hover:bg-slate-200 dark:hover:bg-white/10 active:bg-slate-300 dark:active:bg-white/20"
                  >
                    <ModularGridIcon className="text-blue-500" />{" "}
                    <Text weight="medium" scale="sm">
                      <Trans id="ohUJJM" /* Plugins */ />
                    </Text>
                  </IconButton>
                </Row>
                {savedMCPConnectorDetails?.url ? (
                  <GrayCaption>
                    <Trans
                      id="_NmTN4"
                      /* Server: {connectorURL} */ values={{
                        connectorURL: url,
                      }}
                    />
                  </GrayCaption>
                ) : null}
              </SplitRow>
            )}
            {_.map((item) => {
              const found = allPlugins.find(
                (allPlugin) => allPlugin.uuid === item.id,
              );
              return (
                <div
                  data-element-id="mcp-servers-item"
                  data-element-key={item.id}
                  className="p-4 border border-slate-300 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white flex items-center justify-between gap-2"
                  key={item.id}
                >
                  <Row justify="start" gap="2">
                    <HammerIcon className="w-5 h-5" />
                    {found ? (
                      <span>{found.title}</span>
                    ) : (
                      <span>{item.id}</span>
                    )}
                    <span>
                      (
                      <Trans
                        id="Q8HU50"
                        /* {0} tools */ values={{
                          0: item.tools?.length || 0,
                        }}
                      />
                      )
                    </span>
                  </Row>
                  {mcpAsPlugins.find(
                    (mcpAsPlugin) =>
                      mcpAsPlugin.mcpDetails?.staticServerID === item.id,
                  ) ? null : (
                    <ConfirmationButton
                      data-element-id="mcp-servers-stop-button"
                      disabled={isDisabled}
                      className="text-red-500 font-medium hover:underline"
                      onConfirmed={async () => {
                        await stopServer(item.id);
                        await handleThemedButtonClick();
                      }}
                    >
                      <Trans id="e2tFG2" /* Stop Server */ />
                    </ConfirmationButton>
                  )}
                </div>
              );
            })}
          </Stack>
        </Stack>
      )}
    </Column>
  );
}
