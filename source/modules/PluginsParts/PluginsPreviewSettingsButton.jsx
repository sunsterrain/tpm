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
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { SemiboldSmallText } from "../components/common/SemiboldSmallText.jsx";
import { CodeOutput } from "../components/common/CodeOutput.jsx";
import { RedSemiboldText } from "../components/common/RedSemiboldText.jsx";
export function PluginsPreviewSettingsButton({ plugin }) {
  const { i18n, _ } = useLingui();
  const [cachedPluginPreviewSettings, setCachedPluginPreviewSettings] =
    useCachedPluginPreviewSettings({});
  const [state, setState] = useState(null);
  const hasRequiredPluginSettingsResult = hasRequiredPluginSettings(plugin, {
    userPluginSettings: cachedPluginPreviewSettings,
    idField: "uuid",
  });
  const [areSettingsOpen, setAreSettingsOpen] = useState(
    !hasRequiredPluginSettingsResult,
  );
  const [showChevronRightIcon, setShowChevronRightIcon] = useState(false);
  const variableDefaults = resolveVariableDefaults(
    cachedPluginPreviewSettings[plugin.uuid] || {},
    plugin.userSettings || [],
  );
  const length = (plugin.userSettings || []).length;
  return (
    <Column fullHeight gap="4">
      <Stack
        rounded="xl"
        bordered
        className="border-slate-200 dark:border-white/10"
        padding="2"
      >
        <SplitRow gap="2">
          <Button
            data-element-id="plugins-preview-settings-button"
            onClick={() =>
              setAreSettingsOpen((previousState) => !previousState)
            }
            rounded="md"
            weight="semibold"
            layout="row"
            gap="1.5"
            scale="base"
            padding="slim"
            align="start"
            className="min-w-0 text-slate-900 dark:text-white"
          >
            {areSettingsOpen ? (
              <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 rotate-90 rtl:-rotate-90" />
            ) : (
              <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
            )}
            <span>
              <Trans id="xWsR91" /* Plugin settings */ />
            </span>
            <ThemedBadge
              theme="default-light"
              className="ms-1 dark:bg-white/10 dark:text-white"
            >
              {length ? (
                <Trans
                  id="490KMR"
                  /* {settingValueCount} settings */ values={{
                    settingValueCount: length,
                  }}
                />
              ) : (
                _({
                  id: "EdQY6l" /* None */,
                })
              )}
            </ThemedBadge>
            {hasRequiredPluginSettingsResult ? null : (
              <div className="bg-red-500 w-2 h-2 rounded-full" />
            )}
          </Button>
          {hasRequiredPluginSettingsResult ? null : (
            <Text
              noShrink
              className="pe-2"
              scale="sm"
              weight="semibold"
              tone="danger"
            >
              <Trans id="lbiCCY" /* Settings required */ />
            </Text>
          )}
        </SplitRow>
        {areSettingsOpen ? (
          <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
            <PluginUserSettingsForm
              userSettings={(plugin.userSettings || []).map((setting) =>
                PluginSettingTranslations({
                  i18n,
                  pluginID: plugin.id,
                  setting,
                }),
              )}
              entries={variableDefaults}
              onSave={(event) => {
                const options = {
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
                if (
                  hasRequiredPluginSettings(plugin, {
                    userPluginSettings: {
                      [plugin.uuid]: options,
                    },
                    idField: "uuid",
                  })
                ) {
                  setAreSettingsOpen(false);
                }
              }}
            />
            {getPluginFunctions(plugin).find(
              (pluginFunction) => pluginFunction.implementationType === "mcp",
            ) ? (
              <div>
                <McpConnectorCredentialsForm
                  credentials={{
                    connectorURL: variableDefaults?.MCP_CONNECTOR_URL || "",
                    connectorAuthToken:
                      variableDefaults?.MCP_CONNECTOR_AUTH_TOKEN || "",
                  }}
                  setCredentials={(credentials) => {
                    setCachedPluginPreviewSettings(
                      (previousCachedPluginPreviewSettings) => ({
                        ...previousCachedPluginPreviewSettings,
                        [plugin.uuid]: {
                          ...(previousCachedPluginPreviewSettings[
                            plugin.uuid
                          ] || {}),
                          MCP_CONNECTOR_URL: credentials.connectorURL,
                          MCP_CONNECTOR_AUTH_TOKEN:
                            credentials.connectorAuthToken,
                        },
                      }),
                    );
                  }}
                />
              </div>
            ) : null}
          </Stack>
        ) : null}
      </Stack>
      {hasRequiredPluginSettingsResult ? (
        <Stack
          rounded="xl"
          bordered
          className="border-slate-200 dark:border-white/10"
          padding="2"
        >
          <Button
            data-element-id="plugins-preview-debug-button"
            onClick={() =>
              setShowChevronRightIcon((previousFlag) => !previousFlag)
            }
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
            {showChevronRightIcon ? (
              <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 rotate-90 rtl:-rotate-90" />
            ) : (
              <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
            )}
            <span>
              <Trans id="a5Zg1q" /* Debug info */ />
            </span>
          </Button>
          {showChevronRightIcon ? (
            state ? (
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                {state.functionArguments ? (
                  <Stack space="2">
                    <SemiboldSmallText>
                      <Trans id="lw9tGO" /* Input: */ />
                    </SemiboldSmallText>
                    <CodeOutput>
                      <code>
                        {JSON.stringify(state.functionArguments, null, 2)}
                      </code>
                    </CodeOutput>
                  </Stack>
                ) : null}
                {state.error ? (
                  <Stack space="2">
                    <RedSemiboldText>
                      <Trans id="4BITzH" /* Error: */ />
                    </RedSemiboldText>
                    <pre className="text-xs whitespace-pre-wrap break-words bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400 p-3 rounded-xl overflow-auto max-h-[400px]">
                      <code>
                        {typeof state.error == "string"
                          ? state.error
                          : JSON.stringify(state.error, null, 2)}
                      </code>
                    </pre>
                  </Stack>
                ) : null}
                {state.toolResponse ? (
                  <Stack space="2">
                    <SemiboldSmallText>
                      <Trans id="xmmt-l" /* Output: */ />
                    </SemiboldSmallText>
                    <CodeOutput>
                      <code>
                        {typeof state.toolResponse == "string"
                          ? state.toolResponse
                          : JSON.stringify(state.toolResponse, null, 2)}
                      </code>
                    </CodeOutput>
                  </Stack>
                ) : null}
              </Stack>
            ) : (
              <div className="ps-7 pe-2 pt-2 pb-2 text-sm text-slate-500 dark:text-slate-400">
                <Trans
                  id="PLLAHC" /* Click on a plugin call in the chat message to see debug info. */
                />
              </div>
            )
          ) : null}
        </Stack>
      ) : null}
      <div className="grow relative">
        {hasRequiredPluginSettingsResult ? null : (
          <div className="absolute inset-0 bg-white/90 dark:bg-black/90 rounded-lg shadow-sm overflow-hidden z-10 flex items-center justify-center">
            <div className="text-gray-500 font-semibold">
              <Trans
                id="Nyr9NK" /* Enter all required settings to start preview. */
              />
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
            setShowChevronRightIcon(true);
          }}
        />
      </div>
    </Column>
  );
}
