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
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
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
    <Column align="start" justify="start" gap="4" growToFill>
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
        <Stack tone="error" textSize="sm" fullWidth>
          {text}
        </Stack>
      ) : null}
      {showSplitRow ? (
        <Stack position="relative" fullWidth fullHeight>
          <Button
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
            layout="inlineCenter"
            focusRing
            fill="whiteGrayDeep"
            hoverFill="gray"
            rounded="md"
            gap="2"
            scale="sm"
            padding="iconMd"
            position="absolute"
            ms="2"
            focusRingColor="blue"
            edge="top2"
            className="end-2 text-slate-800 dark:text-white shadow active:bg-slate-200 dark:active:bg-slate-700"
          >
            <MagicWandIcon className="w-4 h-4" />
          </Button>
          <TextAreaField
            data-element-id="mcp-servers-json-textarea"
            rows={15}
            disabled={isDisabled}
            layout="filled"
            fill="slate"
            rounded="xl"
            padding="x4"
            fullWidth
            text="sm"
            hint="slateLight"
            fullHeight
            mono
            className={joinClassNames(
              "dark:placeholder:text-slate-400 grow py-4 disabled:text-slate-500",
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
          clickThrough={isDisabled}
          opacity={isDisabled ? "half" : undefined}
        >
          <Stack space="2">
            {_.length === 0 ? (
              <Box
                fullWidth
                padding="4"
                rounded="lg"
                textSize="sm"
                textAlign="center"
                tone="slateMuted"
                dashed
                sideLine="thick"
                className="border-slate-300 dark:bg-white/10 dark:border-slate-600"
              >
                <Trans
                  id="lVU8r2" /* No MCP active servers. Click Edit Servers to add one. */
                />
              </Box>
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
                    justify="start"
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
                <Stack
                  data-element-id="mcp-servers-item"
                  data-element-key={item.id}
                  tone="strong"
                  fill="slate"
                  layout="row"
                  align="center"
                  justify="between"
                  gap="2"
                  padding="4"
                  rounded="lg"
                  bordered
                  className="border-slate-300"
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
                </Stack>
              );
            })}
          </Stack>
        </Stack>
      )}
    </Column>
  );
}
