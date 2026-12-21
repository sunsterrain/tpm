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
import { RowEnd2, RowStart2 } from "../components/layout/Row.jsx";
import { McpServersExampleButton } from "../components/buttons/McpServersExampleButton.jsx";
import { McpServersFormatJsonButton } from "../components/buttons/McpServersFormatJsonButton.jsx";
import { Stack2 } from "../components/layout/Stack.jsx";
import { McpServersPluginsShortcutButton } from "../components/buttons/McpServersPluginsShortcutButton.jsx";
import { GrayCaption } from "../components/text/Muted.jsx";
import { McpServersItem } from "../components/layout/McpServersItem.jsx";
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
    <div className="grow flex items-start justify-start flex-col gap-4">
      {flag ? (
        <div className="flex items-center justify-between gap-2 w-full">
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
          <RowEnd2>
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
          </RowEnd2>
        </div>
      ) : (
        <div className=" flex items-center justify-between gap-2 w-full">
          <div className="flex-shrink-0">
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
          </div>
          <div className="flex items-center justify-end gap-2 w-full">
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
          </div>
        </div>
      )}
      {!value && flag ? (
        <McpServersExampleButton
          onClick={() => {
            setDraftMCPServersJSON(mcpServersConfigExample);
          }}
        >
          <Trans id="rBufMP" />
        </McpServersExampleButton>
      ) : null}
      {text ? <div className="text-red-500 text-sm w-full">{text}</div> : null}
      {flag ? (
        <div className="relative w-full h-full">
          <McpServersFormatJsonButton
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
          >
            <MagicWandIcon className="w-4 h-4" />
          </McpServersFormatJsonButton>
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
        </div>
      ) : (
        <div
          className={joinClassNames(
            "relative w-full h-full",
            isDisabled ? "opacity-50 pointer-events-none " : "",
          )}
        >
          <Stack2>
            {0 === _.length ? (
              <div className="text-slate-500 text-sm w-full p-4 text-center border-2 border-slate-300 border-dashed rounded-lg dark:bg-white/10 dark:border-slate-600">
                <Trans id="lVU8r2" />
              </div>
            ) : (
              <div className=" flex items-center justify-between gap-2 flex-wrap">
                <RowStart2>
                  <div>
                    <Trans id="YRCl6R" />
                  </div>
                  <McpServersPluginsShortcutButton
                    onClick={onPluginShortcutClick}
                  >
                    <ModularGridIcon className="text-blue-500" />{" "}
                    <span className="font-medium text-sm">
                      <Trans id="ohUJJM" />
                    </span>
                  </McpServersPluginsShortcutButton>
                </RowStart2>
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
              </div>
            )}
            {_.map((item) => {
              let found = allPlugins.find(
                (allPlugin) => allPlugin.uuid === item.id,
              );
              return (
                <McpServersItem data-element-key={item.id} key={item.id}>
                  <RowStart2>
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
                  </RowStart2>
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
                </McpServersItem>
              );
            })}
          </Stack2>
        </div>
      )}
    </div>
  );
}
