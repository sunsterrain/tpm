import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { HammerIcon } from "../../shared/icons/HammerIcon.jsx";
import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.jsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { WifiIcon } from "../../shared/icons/WifiIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { useDraftMCPServersJSON } from "../plugins/pluginPreferences.js";
import { mcpServersConfigExample } from "./settingsPanelHelpers.js";
import {
  MagicWandIcon,
  RefreshIcon,
} from "../../services/storage/ChatStorage.jsx";
import { tryParseJson } from "../../shared/utils/data.js";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.js";
import { useMcpConnector } from "../plugins/McpConnectorProvider.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { GrayCaption } from "../../shared/ui/common/GrayCaption.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  McpServersFormatJsonButton,
  McpServersItem,
  McpServersJsonText,
  McpServersPluginsShortcutButton,
  NoActiveServersNote,
  SetupConnectorColumn,
} from "./McpServersSetupConnectorButtonElements.jsx";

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
  const [errorMessage, setErrorMessage] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [showSplitRow, setShowSplitRow] = useState(false);
  const mcpServerKeySet = useMemo(
    () =>
      new Set(Object.keys(tryParseJson(savedMCPServersJSON)?.mcpServers || {})),
    [savedMCPServersJSON],
  );
  const _ = useMemo(
    () => mcpServers.filter((mcpServer) => mcpServerKeySet.has(mcpServer.id)),
    [mcpServers, mcpServerKeySet],
  );
  useMountEffect(() => {
    handleThemedButtonClick();
  });
  const handleThemedButtonClick = async (draftMCPServersJSON) => {
    setIsDisabled(true);
    setErrorMessage("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await startServers(draftMCPServersJSON);
      loadServers();
    } catch (error) {
      console.error(error);
      const { message } = error;
      setErrorMessage(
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
    setErrorMessage("");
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
        setErrorMessage(error.message);
      }
    } catch (error) {
      console.log(error.message);
      const { message } = error;
      setErrorMessage(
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
    setErrorMessage("");
    setDraftMCPServersJSON(savedMCPServersJSON);
  };
  return (
    <SetupConnectorColumn>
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
            {errorMessage ? (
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
      {errorMessage ? (
        <Stack tone="error" textSize="sm" fullWidth>
          {errorMessage}
        </Stack>
      ) : null}
      {showSplitRow ? (
        <Stack position="relative" fullWidth fullHeight>
          <McpServersFormatJsonButton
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
                setErrorMessage("");
              } catch (error) {
                const { message } = error;
                setErrorMessage(
                  i18n._({
                    id: "-8_yEM" /* Invalid JSON format: {message} */,
                    values: {
                      message,
                    },
                  }),
                );
              }
            }}
          >
            <MagicWandIcon className="w-4 h-4" />
          </McpServersFormatJsonButton>
          <McpServersJsonText
            data-element-id="mcp-servers-json-textarea"
            rows={15}
            disabled={isDisabled}
            className={joinClassNames(
              "dark:placeholder:text-slate-400 grow py-4 disabled:text-slate-500",
              errorMessage ? "text-red-500" : "text-slate-900 dark:text-white",
            )}
            placeholder={mcpServersConfigExample}
            value={draftMCPServersJSON}
            onChange={(event) => {
              setDraftMCPServersJSON(event.target.value);
              setErrorMessage("");
            }}
          />
        </Stack>
      ) : (
        <Stack
          fullWidth
          position="relative"
          fullHeight
          clickThrough={isDisabled}
          opacity={isDisabled ? "half" : undefined}
        >
          <Stack space="2">
            {_.length === 0 ? (
              <NoActiveServersNote>
                <Trans
                  id="lVU8r2" /* No MCP active servers. Click Edit Servers to add one. */
                />
              </NoActiveServersNote>
            ) : (
              <SplitRow gap="2" wrapItems>
                <Row justify="start" gap="2">
                  <div>
                    <Trans
                      id="YRCl6R" /* Active MCP servers will show up in */
                    />
                  </div>
                  <McpServersPluginsShortcutButton
                    data-element-id="mcp-servers-plugins-shortcut-button"
                    onClick={onPluginShortcutClick}
                  >
                    <ModularGridIcon className="text-blue-500" />{" "}
                    <Text weight="medium" scale="sm">
                      <Trans id="ohUJJM" /* Plugins */ />
                    </Text>
                  </McpServersPluginsShortcutButton>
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
                (plugin) => plugin.uuid === item.id,
              );
              return (
                <McpServersItem
                  data-element-id="mcp-servers-item"
                  data-element-key={item.id}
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
                      weight="medium"
                      tone="error"
                      underlineOnHover
                      onConfirmed={async () => {
                        await stopServer(item.id);
                        await handleThemedButtonClick();
                      }}
                    >
                      <Trans id="e2tFG2" /* Stop Server */ />
                    </ConfirmationButton>
                  )}
                </McpServersItem>
              );
            })}
          </Stack>
        </Stack>
      )}
    </SetupConnectorColumn>
  );
}
