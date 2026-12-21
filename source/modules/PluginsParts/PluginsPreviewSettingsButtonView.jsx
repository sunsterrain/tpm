import { ThemedBadge } from "../ui/ThemedBadge.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { useCachedPluginPreviewSettings } from "../Plugins.jsx";
import { EmbeddedChat } from "../chat/EmbeddedChat.jsx";
import { McpConnectorCredentialsForm } from "../plugins/McpConnectorSettings.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { PluginSettingTranslations } from "../plugins/PluginSettingTranslations.jsx";
import { PluginUserSettingsForm } from "../plugins/PluginUserSettingsForm.jsx";
import { resolveVariableDefaults } from "../Toolbox.jsx";
import { hasRequiredPluginSettings } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function PluginsPreviewSettingsButtonView({ plugin }) {
  let { i18n, _: l } = useLingui(),
    [cachedPluginPreviewSettings, setCachedPluginPreviewSettings] =
      useCachedPluginPreviewSettings({}),
    [d, o] = React.useState(null),
    c = hasRequiredPluginSettings(plugin, {
      userPluginSettings: cachedPluginPreviewSettings,
      idField: "uuid",
    }),
    [u, m] = React.useState(!c),
    [x, p] = React.useState(false),
    h = resolveVariableDefaults(
      cachedPluginPreviewSettings[plugin.uuid] || {},
      plugin.userSettings || [],
    ),
    g = (plugin.userSettings || []).length;
  return (
    <div className="h-full flex flex-col gap-4">
      <div className="rounded-xl border border-slate-200 dark:border-white/10 p-2">
        <div className="flex items-center justify-between gap-2">
          <button
            data-element-id="plugins-preview-settings-button"
            onClick={() => m((e) => !e)}
            className="flex min-w-0 items-center gap-1.5 rounded-md px-2 py-2 text-start text-base font-semibold text-slate-900 dark:text-white"
          >
            {u ? (
              <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 rotate-90 rtl:-rotate-90" />
            ) : (
              <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
            )}
            <span>
              <Trans id="xWsR91" />
            </span>
            <ThemedBadge
              theme="default-light"
              className="ms-1 dark:bg-white/10 dark:text-white"
            >
              {g ? (
                <Trans
                  id="490KMR"
                  values={{
                    settingValueCount: g,
                  }}
                />
              ) : (
                l({
                  id: "EdQY6l",
                })
              )}
            </ThemedBadge>
            {c ? null : <div className="bg-red-500 w-2 h-2 rounded-full" />}
          </button>
          {c ? null : (
            <span className="shrink-0 pe-2 text-sm font-semibold text-red-600 dark:text-red-400">
              <Trans id="lbiCCY" />
            </span>
          )}
        </div>
        {u ? (
          <div className="ps-7 pe-2 pt-2 pb-2 space-y-4">
            <PluginUserSettingsForm
              userSettings={(plugin.userSettings || []).map((t) =>
                PluginSettingTranslations({
                  i18n,
                  pluginID: plugin.id,
                  setting: t,
                }),
              )}
              entries={h}
              onSave={(t) => {
                let s = {
                  ...h,
                  ...t,
                };
                setCachedPluginPreviewSettings((t) => ({
                  ...t,
                  [plugin.uuid]: {
                    ...(t[plugin.uuid] || {}),
                    ...s,
                  },
                }));
                hasRequiredPluginSettings(plugin, {
                  userPluginSettings: {
                    [plugin.uuid]: s,
                  },
                  idField: "uuid",
                }) && m(false);
              }}
            />
            {getPluginFunctions(plugin).find(
              (e) => "mcp" === e.implementationType,
            ) ? (
              <div>
                <McpConnectorCredentialsForm
                  credentials={{
                    connectorURL: h?.MCP_CONNECTOR_URL || "",
                    connectorAuthToken: h?.MCP_CONNECTOR_AUTH_TOKEN || "",
                  }}
                  setCredentials={(t) => {
                    setCachedPluginPreviewSettings((s) => ({
                      ...s,
                      [plugin.uuid]: {
                        ...(s[plugin.uuid] || {}),
                        MCP_CONNECTOR_URL: t.connectorURL,
                        MCP_CONNECTOR_AUTH_TOKEN: t.connectorAuthToken,
                      },
                    }));
                  }}
                />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      {c ? (
        <div className="rounded-xl border border-slate-200 dark:border-white/10 p-2">
          <button
            data-element-id="plugins-preview-debug-button"
            onClick={() => p((e) => !e)}
            className="flex w-full items-center gap-1.5 rounded-md px-2 py-2 text-start text-base font-semibold text-slate-900 dark:text-white"
          >
            {x ? (
              <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 rotate-90 rtl:-rotate-90" />
            ) : (
              <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
            )}
            <span>
              <Trans id="a5Zg1q" />
            </span>
          </button>
          {x ? (
            d ? (
              <div className="ps-7 pe-2 pt-2 pb-2 space-y-4">
                {d.functionArguments ? (
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      <Trans id="lw9tGO" />
                    </div>
                    <pre className="text-xs whitespace-pre-wrap bg-slate-100 dark:bg-white/10 p-3 rounded-xl overflow-auto max-h-[400px]">
                      <code>
                        {JSON.stringify(d.functionArguments, null, 2)}
                      </code>
                    </pre>
                  </div>
                ) : null}
                {d.error ? (
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-red-600 dark:text-red-400">
                      <Trans id="4BITzH" />
                    </div>
                    <pre className="text-xs whitespace-pre-wrap break-words bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400 p-3 rounded-xl overflow-auto max-h-[400px]">
                      <code>
                        {"string" == typeof d.error
                          ? d.error
                          : JSON.stringify(d.error, null, 2)}
                      </code>
                    </pre>
                  </div>
                ) : null}
                {d.toolResponse ? (
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      <Trans id="xmmt-l" />
                    </div>
                    <pre className="text-xs whitespace-pre-wrap bg-slate-100 dark:bg-white/10 p-3 rounded-xl overflow-auto max-h-[400px]">
                      <code>
                        {"string" == typeof d.toolResponse
                          ? d.toolResponse
                          : JSON.stringify(d.toolResponse, null, 2)}
                      </code>
                    </pre>
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="ps-7 pe-2 pt-2 pb-2 text-sm text-slate-500 dark:text-slate-400">
                <Trans id="PLLAHC" />
              </div>
            )
          ) : null}
        </div>
      ) : null}
      <div className="grow relative">
        {c ? null : (
          <div className="absolute inset-0 bg-white/90 dark:bg-black/90 rounded-lg shadow-sm overflow-hidden z-10 flex items-center justify-center">
            <div className="text-gray-500 font-semibold">
              <Trans id="Nyr9NK" />
            </div>
          </div>
        )}
        <EmbeddedChat
          plugins={[plugin]}
          pluginsUserSettings={{
            [plugin.uuid]: h,
          }}
          onToolCallDetailsClick={(e) => {
            o(e);
            p(true);
          }}
        />
      </div>
    </div>
  );
}
