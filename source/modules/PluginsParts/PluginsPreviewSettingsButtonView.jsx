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
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
export function PluginsPreviewSettingsButtonView({ plugin }) {
  let { i18n, _: _ } = useLingui(),
    [cachedPluginPreviewSettings, setCachedPluginPreviewSettings] =
      useCachedPluginPreviewSettings({}),
    [state, setState] = React.useState(null),
    hasRequiredPluginSettingsResult = hasRequiredPluginSettings(plugin, {
      userPluginSettings: cachedPluginPreviewSettings,
      idField: "uuid",
    }),
    [state2, setState2] = React.useState(!hasRequiredPluginSettingsResult),
    [flag, setFlag] = React.useState(false),
    variableDefaults = resolveVariableDefaults(
      cachedPluginPreviewSettings[plugin.uuid] || {},
      plugin.userSettings || [],
    ),
    length = (plugin.userSettings || []).length;
  return (
    <Stack layout="column" gap="4" className="h-full">
      <div className="rounded-xl border border-slate-200 dark:border-white/10 p-2">
        <Stack layout="row" align="center" justify="between" gap="2">
          <Button
            data-element-id="plugins-preview-settings-button"
            onClick={() => setState2((previousState2) => !previousState2)}
            rounded="md"
            weight="semibold"
            layout="row"
            gap="1.5"
            scale="base"
            padding="slim"
            align="start"
            className="min-w-0 text-slate-900 dark:text-white"
          >
            {state2 ? (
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
              {length ? (
                <Trans
                  id="490KMR"
                  values={{
                    settingValueCount: length,
                  }}
                />
              ) : (
                _({
                  id: "EdQY6l",
                })
              )}
            </ThemedBadge>
            {hasRequiredPluginSettingsResult ? null : (
              <div className="bg-red-500 w-2 h-2 rounded-full" />
            )}
          </Button>
          {hasRequiredPluginSettingsResult ? null : (
            <Text
              as="span"
              tone="danger"
              scale="sm"
              weight="semibold"
              noShrink
              className="pe-2"
            >
              <Trans id="lbiCCY" />
            </Text>
          )}
        </Stack>
        {state2 ? (
          <div className="ps-7 pe-2 pt-2 pb-2 space-y-4">
            <PluginUserSettingsForm
              userSettings={(plugin.userSettings || []).map((item) =>
                PluginSettingTranslations({
                  i18n,
                  pluginID: plugin.id,
                  setting: item,
                }),
              )}
              entries={variableDefaults}
              onSave={(event) => {
                let options = {
                  ...variableDefaults,
                  ...event,
                };
                setCachedPluginPreviewSettings(
                  (previousCachedPluginPreviewSettings) => ({
                    ...previousCachedPluginPreviewSettings,
                    [plugin.uuid]: {
                      ...(previousCachedPluginPreviewSettings[plugin.uuid] ||
                        {}),
                      ...options,
                    },
                  }),
                );
                hasRequiredPluginSettings(plugin, {
                  userPluginSettings: {
                    [plugin.uuid]: options,
                  },
                  idField: "uuid",
                }) && setState2(false);
              }}
            />
            {getPluginFunctions(plugin).find(
              (item) => "mcp" === item.implementationType,
            ) ? (
              <div>
                <McpConnectorCredentialsForm
                  credentials={{
                    connectorURL: variableDefaults?.MCP_CONNECTOR_URL || "",
                    connectorAuthToken:
                      variableDefaults?.MCP_CONNECTOR_AUTH_TOKEN || "",
                  }}
                  setCredentials={(value) => {
                    setCachedPluginPreviewSettings(
                      (previousCachedPluginPreviewSettings) => ({
                        ...previousCachedPluginPreviewSettings,
                        [plugin.uuid]: {
                          ...(previousCachedPluginPreviewSettings[
                            plugin.uuid
                          ] || {}),
                          MCP_CONNECTOR_URL: value.connectorURL,
                          MCP_CONNECTOR_AUTH_TOKEN: value.connectorAuthToken,
                        },
                      }),
                    );
                  }}
                />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      {hasRequiredPluginSettingsResult ? (
        <div className="rounded-xl border border-slate-200 dark:border-white/10 p-2">
          <Button
            data-element-id="plugins-preview-debug-button"
            onClick={() => setFlag((previousFlag) => !previousFlag)}
            rounded="md"
            weight="semibold"
            layout="row"
            gap="1.5"
            fullWidth
            scale="base"
            padding="slim"
            align="start"
            className="text-slate-900 dark:text-white"
          >
            {flag ? (
              <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 rotate-90 rtl:-rotate-90" />
            ) : (
              <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
            )}
            <span>
              <Trans id="a5Zg1q" />
            </span>
          </Button>
          {flag ? (
            state ? (
              <div className="ps-7 pe-2 pt-2 pb-2 space-y-4">
                {state.functionArguments ? (
                  <Stack space="2">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      <Trans id="lw9tGO" />
                    </div>
                    <pre className="text-xs whitespace-pre-wrap bg-slate-100 dark:bg-white/10 p-3 rounded-xl overflow-auto max-h-[400px]">
                      <code>
                        {JSON.stringify(state.functionArguments, null, 2)}
                      </code>
                    </pre>
                  </Stack>
                ) : null}
                {state.error ? (
                  <Stack space="2">
                    <div className="text-sm font-semibold text-red-600 dark:text-red-400">
                      <Trans id="4BITzH" />
                    </div>
                    <pre className="text-xs whitespace-pre-wrap break-words bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400 p-3 rounded-xl overflow-auto max-h-[400px]">
                      <code>
                        {"string" == typeof state.error
                          ? state.error
                          : JSON.stringify(state.error, null, 2)}
                      </code>
                    </pre>
                  </Stack>
                ) : null}
                {state.toolResponse ? (
                  <Stack space="2">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      <Trans id="xmmt-l" />
                    </div>
                    <pre className="text-xs whitespace-pre-wrap bg-slate-100 dark:bg-white/10 p-3 rounded-xl overflow-auto max-h-[400px]">
                      <code>
                        {"string" == typeof state.toolResponse
                          ? state.toolResponse
                          : JSON.stringify(state.toolResponse, null, 2)}
                      </code>
                    </pre>
                  </Stack>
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
        {hasRequiredPluginSettingsResult ? null : (
          <div className="absolute inset-0 bg-white/90 dark:bg-black/90 rounded-lg shadow-sm overflow-hidden z-10 flex items-center justify-center">
            <div className="text-gray-500 font-semibold">
              <Trans id="Nyr9NK" />
            </div>
          </div>
        )}
        <EmbeddedChat
          plugins={[plugin]}
          pluginsUserSettings={{
            [plugin.uuid]: variableDefaults,
          }}
          onToolCallDetailsClick={(event) => {
            setState(event);
            setFlag(true);
          }}
        />
      </div>
    </Stack>
  );
}
