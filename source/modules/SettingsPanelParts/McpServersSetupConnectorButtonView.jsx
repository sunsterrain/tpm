import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { HammerIcon } from "../icons/HammerIcon.jsx";
import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { WifiIcon } from "../icons/WifiIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import {
  useDraftMCPServersJSON,
  mcpServersConfigExample,
} from "../SettingsPanel.jsx";
import { MagicWandIcon } from "../ChatStorage.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { tryParseJson, joinClassNames } from "../ChatUtilities.jsx";
import { SkillArchiveUtilities } from "../agents/SkillArchiveUtilities.jsx";
import { useMcpConnector } from "../plugins/McpConnectorProvider.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { GrayCaption } from "../components/common/GrayCaption.jsx";
export function McpServersSetupConnectorButtonView({
  onSetupConnector,
  onPluginShortcutClick,
}) {
  let {
      savedMCPServersJSON,
      setSavedMCPServersJSON,
      startServers,
      loadServers,
      mcpServers,
      stopServer,
      mcpAsPlugins,
      savedMCPConnectorDetails,
    } = useMcpConnector(),
    [draftMCPServersJSON, setDraftMCPServersJSON] =
      useDraftMCPServersJSON(savedMCPServersJSON),
    { allPlugins } = SkillArchiveUtilities(),
    [value] = React.useState(savedMCPServersJSON),
    [text, setText] = React.useState(""),
    [isDisabled, setIsDisabled] = React.useState(false),
    [flag, setFlag] = React.useState(false),
    value2 = React.useMemo(
      () =>
        new Set(
          Object.keys(tryParseJson(savedMCPServersJSON)?.mcpServers || {}),
        ),
      [savedMCPServersJSON],
    ),
    _ = React.useMemo(
      () => mcpServers.filter((mcpServer) => value2.has(mcpServer.id)),
      [mcpServers, value2],
    );
  MountEffectHook(() => {
    callback();
  });
  let callback = async (value3) => {
      setIsDisabled(true);
      setText("");
      try {
        await new Promise((resolve) => setTimeout(resolve, 500));
        await startServers(value3);
        loadServers();
      } catch (error) {
        console.error(error);
        let { message } = error;
        setText(
          i18n._({
            id: "Ma08jC",
            values: {
              message,
            },
          }),
        );
      } finally {
        setIsDisabled(false);
      }
    },
    handleClick = async () => {
      if (!draftMCPServersJSON) {
        setSavedMCPServersJSON(draftMCPServersJSON);
        setFlag(false);
        callback();
        return;
      }
      setIsDisabled(true);
      setText("");
      try {
        JSON.parse(draftMCPServersJSON);
        try {
          let mcpServers2 = tryParseJson(savedMCPServersJSON)?.mcpServers || {},
            mcpServers3 = tryParseJson(draftMCPServersJSON)?.mcpServers || {},
            filtered = Object.keys(mcpServers2).filter(
              (item) => !Object.keys(mcpServers3).includes(item),
            );
          try {
            await Promise.all(filtered.map((item) => stopServer(item)));
          } catch (error) {}
          await callback(draftMCPServersJSON);
          setSavedMCPServersJSON(draftMCPServersJSON);
          setFlag(false);
        } catch (error) {
          console.error("save server error", error);
          setText(error.message);
        }
      } catch (error) {
        console.log(error.message);
        let { message } = error;
        setText(
          i18n._({
            id: "-8_yEM",
            values: {
              message,
            },
          }),
        );
      } finally {
        setIsDisabled(false);
      }
    },
    url = savedMCPConnectorDetails?.url,
    handleClick2 = async () => {
      setFlag(false);
      setText("");
      setDraftMCPServersJSON(savedMCPServersJSON);
    };
  return (
    <Stack
      className="grow"
      layout="row"
      align="start"
      justify="start"
      extraClassName="flex-col"
      gap="4"
    >
      {flag ? (
        <Stack layout="row" align="center" justify="between" gap="2" fullWidth>
          <div>
            <ThemedButton
              data-element-id="mcp-servers-setup-connector-button"
              theme="slate"
              disabled={isDisabled}
              onClick={onSetupConnector}
            >
              <WifiIcon className="w-4 h-4" />
              <Trans id="cJN_mG" />
            </ThemedButton>
          </div>
          <Stack layout="row" align="center" justify="end" gap="2">
            <ThemedButton
              data-element-id="mcp-servers-cancel-button"
              theme="red"
              disabled={isDisabled}
              onClick={handleClick2}
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="dEgA5A" />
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
              <Trans id="IUwGEM" />
            </ThemedButton>
          </Stack>
        </Stack>
      ) : (
        <Stack layout="row" align="center" justify="between" gap="2" fullWidth>
          <Stack shrinkNone>
            {text ? (
              <ThemedButton
                data-element-id="mcp-servers-setup-connector-button"
                theme="slate"
                disabled={isDisabled}
                onClick={onSetupConnector}
              >
                <WifiIcon className="w-4 h-4 text-red-500" />
                <Trans id="cJN_mG" />
              </ThemedButton>
            ) : null}
          </Stack>
          <Stack layout="row" align="center" justify="end" gap="2" fullWidth>
            <ThemedButton
              data-element-id="mcp-servers-refresh-button"
              disabled={isDisabled}
              onClick={() => callback()}
              theme="slate"
            >
              <RefreshIcon
                className={joinClassNames(
                  "w-4 h-4",
                  isDisabled && "animate-spin",
                )}
              />
              <Trans id="lCF0wC" />
            </ThemedButton>
            <ThemedButton
              data-element-id="mcp-servers-edit-button"
              disabled={isDisabled}
              onClick={() => {
                setFlag(true);
              }}
              theme="slate"
            >
              <EditPencilIcon className="w-4 h-4" />
              <Trans id="OxG7d7" />
            </ThemedButton>
          </Stack>
        </Stack>
      )}
      {!value && flag ? (
        <button
          data-element-id="mcp-servers-example-button"
          onClick={() => {
            setDraftMCPServersJSON(mcpServersConfigExample);
          }}
          className="text-blue-500 hover:underline font-semibold"
        >
          <Trans id="rBufMP" />
        </button>
      ) : null}
      {text ? (
        <Stack className="text-red-500" textSize="sm" fullWidth>
          {text}
        </Stack>
      ) : null}
      {flag ? (
        <Stack position="relative" fullWidth fullHeight>
          <button
            data-element-id="mcp-servers-format-json-button"
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "7NUdYt",
            })}
            onClick={() => {
              try {
                let parsed = JSON.parse(draftMCPServersJSON),
                  json = JSON.stringify(parsed, null, 2);
                setDraftMCPServersJSON(json);
                setText("");
              } catch (error) {
                let { message } = error;
                setText(
                  i18n._({
                    id: "-8_yEM",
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
        <div
          className={joinClassNames(
            "relative w-full h-full",
            isDisabled ? "opacity-50 pointer-events-none " : "",
          )}
        >
          <Stack space="2">
            {0 === _.length ? (
              <div className="text-slate-500 text-sm w-full p-4 text-center border-2 border-slate-300 border-dashed rounded-lg dark:bg-white/10 dark:border-slate-600">
                <Trans id="lVU8r2" />
              </div>
            ) : (
              <Stack
                layout="row"
                align="center"
                justify="between"
                gap="2"
                wrapItems
              >
                <Stack layout="row" align="center" justify="start" gap="2">
                  <div>
                    <Trans id="YRCl6R" />
                  </div>
                  <Button
                    data-element-id="mcp-servers-plugins-shortcut-button"
                    onClick={onPluginShortcutClick}
                    layout="inlineRow"
                    className="justify-start"
                    gap="2"
                    padding="iconMd"
                    rounded="xl"
                    extraClassName="hover:bg-slate-200 dark:hover:bg-white/10 active:bg-slate-300 dark:active:bg-white/20"
                  >
                    <ModularGridIcon className="text-blue-500" />{" "}
                    <Text weight="medium" scale="sm">
                      <Trans id="ohUJJM" />
                    </Text>
                  </Button>
                </Stack>
                {savedMCPConnectorDetails?.url ? (
                  <GrayCaption>
                    <Trans
                      id="_NmTN4"
                      values={{
                        connectorURL: url,
                      }}
                    />
                  </GrayCaption>
                ) : null}
              </Stack>
            )}
            {_.map((item) => {
              let found = allPlugins.find(
                (allPlugin) => allPlugin.uuid === item.id,
              );
              return (
                <div
                  data-element-id="mcp-servers-item"
                  data-element-key={item.id}
                  className="p-4 border border-slate-300 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white flex items-center justify-between gap-2"
                  key={item.id}
                >
                  <Stack layout="row" align="center" justify="start" gap="2">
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
                        values={{
                          0: item.tools?.length || 0,
                        }}
                      />
                      )
                    </span>
                  </Stack>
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
                        await callback();
                      }}
                    >
                      <Trans id="e2tFG2" />
                    </ConfirmationButton>
                  )}
                </div>
              );
            })}
          </Stack>
        </div>
      )}
    </Stack>
  );
}
