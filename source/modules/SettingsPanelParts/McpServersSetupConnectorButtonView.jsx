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
    [v] = React.useState(savedMCPServersJSON),
    [y, w] = React.useState(""),
    [N, k] = React.useState(false),
    [O, C] = React.useState(false),
    S = React.useMemo(
      () =>
        new Set(
          Object.keys(tryParseJson(savedMCPServersJSON)?.mcpServers || {}),
        ),
      [savedMCPServersJSON],
    ),
    _ = React.useMemo(
      () => mcpServers.filter((e) => S.has(e.id)),
      [mcpServers, S],
    );
  MountEffectHook(() => {
    A();
  });
  let A = async (e) => {
      k(true);
      w("");
      try {
        await new Promise((e) => setTimeout(e, 500));
        await startServers(e);
        loadServers();
      } catch (error) {
        console.error(error);
        let { message } = error;
        w(
          i18n._({
            id: "Ma08jC",
            values: {
              message,
            },
          }),
        );
      } finally {
        k(false);
      }
    },
    E = async () => {
      if (!draftMCPServersJSON) {
        setSavedMCPServersJSON(draftMCPServersJSON);
        C(false);
        A();
        return;
      }
      k(true);
      w("");
      try {
        JSON.parse(draftMCPServersJSON);
        try {
          let e = tryParseJson(savedMCPServersJSON)?.mcpServers || {},
            t = tryParseJson(draftMCPServersJSON)?.mcpServers || {},
            s = Object.keys(e).filter((e) => !Object.keys(t).includes(e));
          try {
            await Promise.all(s.map((e) => stopServer(e)));
          } catch (error) {}
          await A(draftMCPServersJSON);
          setSavedMCPServersJSON(draftMCPServersJSON);
          C(false);
        } catch (error) {
          console.error("save server error", error);
          w(error.message);
        }
      } catch (error) {
        console.log(error.message);
        let { message } = error;
        w(
          i18n._({
            id: "-8_yEM",
            values: {
              message,
            },
          }),
        );
      } finally {
        k(false);
      }
    },
    M = savedMCPConnectorDetails?.url,
    L = async () => {
      C(false);
      w("");
      setDraftMCPServersJSON(savedMCPServersJSON);
    };
  return (
    <div className="grow flex items-start justify-start flex-col gap-4">
      {O ? (
        <div className="flex items-center justify-between gap-2 w-full">
          <div>
            <ThemedButton
              data-element-id="mcp-servers-setup-connector-button"
              theme="slate"
              disabled={N}
              onClick={onSetupConnector}
            >
              <WifiIcon className="w-4 h-4" />
              <Trans id="cJN_mG" />
            </ThemedButton>
          </div>
          <div className="flex items-center justify-end gap-2">
            <ThemedButton
              data-element-id="mcp-servers-cancel-button"
              theme="red"
              disabled={N}
              onClick={L}
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="dEgA5A" />
            </ThemedButton>
            <ThemedButton
              data-element-id="mcp-servers-save-button"
              disabled={N}
              onClick={E}
            >
              {N ? <LoadingSpinner /> : <CheckIcon className="w-4 h-4" />}
              <Trans id="IUwGEM" />
            </ThemedButton>
          </div>
        </div>
      ) : (
        <div className=" flex items-center justify-between gap-2 w-full">
          <div className="flex-shrink-0">
            {y ? (
              <ThemedButton
                data-element-id="mcp-servers-setup-connector-button"
                theme="slate"
                disabled={N}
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
              disabled={N}
              onClick={() => A()}
              theme="slate"
            >
              <RefreshIcon
                className={joinClassNames("w-4 h-4", N && "animate-spin")}
              />
              <Trans id="lCF0wC" />
            </ThemedButton>
            <ThemedButton
              data-element-id="mcp-servers-edit-button"
              disabled={N}
              onClick={() => {
                C(true);
              }}
              theme="slate"
            >
              <EditPencilIcon className="w-4 h-4" />
              <Trans id="OxG7d7" />
            </ThemedButton>
          </div>
        </div>
      )}
      {!v && O ? (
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
      {y ? <div className="text-red-500 text-sm w-full">{y}</div> : null}
      {O ? (
        <div className="relative w-full h-full">
          <button
            data-element-id="mcp-servers-format-json-button"
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "7NUdYt",
            })}
            onClick={() => {
              try {
                let e = JSON.parse(draftMCPServersJSON),
                  t = JSON.stringify(e, null, 2);
                setDraftMCPServersJSON(t);
                w("");
              } catch (error) {
                let { message } = error;
                w(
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
            disabled={N}
            className={joinClassNames(
              "bg-slate-100 dark:bg-white/10 placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl w-full font-mono text-sm py-4 h-full disabled:text-slate-500",
              y ? "text-red-500" : "text-slate-900 dark:text-white",
            )}
            placeholder={mcpServersConfigExample}
            value={draftMCPServersJSON}
            onChange={(e) => {
              setDraftMCPServersJSON(e.target.value);
              w("");
            }}
          />
        </div>
      ) : (
        <div
          className={joinClassNames(
            "relative w-full h-full",
            N ? "opacity-50 pointer-events-none " : "",
          )}
        >
          <div className="space-y-2">
            {0 === _.length ? (
              <div className="text-slate-500 text-sm w-full p-4 text-center border-2 border-slate-300 border-dashed rounded-lg dark:bg-white/10 dark:border-slate-600">
                <Trans id="lVU8r2" />
              </div>
            ) : (
              <div className=" flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center justify-start gap-2">
                  <div>
                    <Trans id="YRCl6R" />
                  </div>
                  <button
                    data-element-id="mcp-servers-plugins-shortcut-button"
                    onClick={onPluginShortcutClick}
                    className="inline-flex items-center justify-start gap-2 p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 active:bg-slate-300 dark:active:bg-white/20"
                  >
                    <ModularGridIcon className="text-blue-500" />{" "}
                    <span className="font-medium text-sm">
                      <Trans id="ohUJJM" />
                    </span>
                  </button>
                </div>
                {savedMCPConnectorDetails?.url ? (
                  <div className="text-gray-500 text-xs">
                    <Trans
                      id="_NmTN4"
                      values={{
                        connectorURL: M,
                      }}
                    />
                  </div>
                ) : null}
              </div>
            )}
            {_.map((e) => {
              let a = allPlugins.find((t) => t.uuid === e.id);
              return (
                <div
                  data-element-id="mcp-servers-item"
                  data-element-key={e.id}
                  className="p-4 border border-slate-300 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white flex items-center justify-between gap-2"
                  key={e.id}
                >
                  <div className="flex items-center justify-start gap-2">
                    <HammerIcon className="w-5 h-5" />
                    {a ? <span>{a.title}</span> : <span>{e.id}</span>}
                    <span>
                      (
                      <Trans
                        id="Q8HU50"
                        values={{
                          0: e.tools?.length || 0,
                        }}
                      />
                      )
                    </span>
                  </div>
                  {mcpAsPlugins.find(
                    (t) => t.mcpDetails?.staticServerID === e.id,
                  ) ? null : (
                    <ConfirmationButton
                      data-element-id="mcp-servers-stop-button"
                      disabled={N}
                      className="text-red-500 font-medium hover:underline"
                      onConfirmed={async () => {
                        await stopServer(e.id);
                        await A();
                      }}
                    >
                      <Trans id="e2tFG2" />
                    </ConfirmationButton>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
