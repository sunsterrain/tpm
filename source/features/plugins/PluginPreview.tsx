import { type ComponentProps, useState } from "react";

import type { Plugin, PluginSettingDefinition } from "../../shared/types";
import { PluginCallDebugInfo } from "./PluginCallDebugInfo.tsx";

import { useCachedPluginPreviewSettings } from "./pluginPreferences.ts";
import { EmbeddedChat } from "../chat/sharing/EmbeddedChat.tsx";
import { McpConnectorCredentialsForm } from "./McpConnectorSettings.tsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.ts";
import { PluginSettingTranslations } from "./PluginSettingTranslations.ts";
import { PluginUserSettingsForm } from "./PluginUserSettingsForm.tsx";
import { resolveVariableDefaults } from "./Toolbox.ts";
import { hasRequiredPluginSettings } from "./pluginDefinitions.ts";
import { useLingui, Trans } from "@lingui/react";

import { CollapsedChevron } from "../../shared/ui/icons/CollapsedChevron.tsx";
import { ExpandedChevron } from "./ui/ExpandedChevron.tsx";
import { IndentedFormSection } from "./ui/IndentedFormSection.tsx";
import { OutlinedPanelSection } from "./ui/OutlinedPanelSection.tsx";
import { PreviewSectionButton } from "./ui/PreviewSectionButton.tsx";
import { SettingCountBadge } from "./ui/SettingCountBadge.tsx";

export function PluginPreview({ plugin }: { plugin: Plugin }) {
  const { i18n, _: translate } = useLingui();
  const [cachedPluginPreviewSettings, setCachedPluginPreviewSettings] =
    useCachedPluginPreviewSettings({});
  const [calledFunction, setCalledFunction] = useState<{
    functionArguments: any;
    toolResponse: string | Record<string, any> | null | undefined;
    error: any;
  }>(null as any);
  const isConfigured = hasRequiredPluginSettings(plugin, {
    userPluginSettings: cachedPluginPreviewSettings,
    idField: "uuid",
  });
  const [areSettingsOpen, setAreSettingsOpen] = useState(!isConfigured);
  const [isDebugInfoOpen, setIsDebugInfoOpen] = useState(false);
  const variableDefaults = resolveVariableDefaults(
    cachedPluginPreviewSettings[plugin.uuid] || {},
    plugin.userSettings || [],
  );
  const length = (plugin.userSettings || []).length;
  return (
    <div className="flex flex-col h-full gap-4">
      <OutlinedPanelSection>
        <div className="flex justify-between items-center gap-2">
          <PreviewSectionButton
            data-element-id="plugins-preview-settings-button"
            onClick={() => setAreSettingsOpen((previousState) => !previousState)}
            className="min-w-0"
          >
            {areSettingsOpen ? <ExpandedChevron /> : <CollapsedChevron />}
            <span>
              <Trans id="Plugin settings" />
            </span>
            <SettingCountBadge theme="default-light">
              {length ? (
                <Trans
                  id="{settingValueCount, plural, one {# setting} other {# settings}}"
                  values={{
                    settingValueCount: length,
                  }}
                />
              ) : (
                translate("None")
              )}
            </SettingCountBadge>
            {isConfigured ? null : <div className="h-2 w-2 rounded-full bg-red-500" />}
          </PreviewSectionButton>
          {isConfigured ? null : (
            <span className="shrink-0 pe-2 text-sm font-semibold text-red-600 dark:text-red-400">
              <Trans id="Settings required" />
            </span>
          )}
        </div>
        {areSettingsOpen ? (
          <IndentedFormSection>
            <PluginUserSettingsForm
              userSettings={((plugin.userSettings || []) as PluginSettingDefinition[]).map(
                (setting) =>
                  PluginSettingTranslations({
                    i18n,
                    pluginID: plugin.id,
                    setting,
                  }),
              )}
              entries={variableDefaults}
              onSave={(event) => {
                const previewValues = {
                  ...variableDefaults,
                  ...event,
                };
                setCachedPluginPreviewSettings((previousCachedPluginPreviewSettings) => ({
                  ...previousCachedPluginPreviewSettings,
                  [plugin.uuid]: {
                    ...(previousCachedPluginPreviewSettings[plugin.uuid] || {}),
                    ...previewValues,
                  },
                }));
                if (
                  hasRequiredPluginSettings(plugin, {
                    userPluginSettings: {
                      [plugin.uuid]: previewValues,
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
                    connectorAuthToken: variableDefaults?.MCP_CONNECTOR_AUTH_TOKEN || "",
                  }}
                  setCredentials={(credentials) => {
                    setCachedPluginPreviewSettings((previousCachedPluginPreviewSettings) => ({
                      ...previousCachedPluginPreviewSettings,
                      [plugin.uuid]: {
                        ...(previousCachedPluginPreviewSettings[plugin.uuid] || {}),
                        MCP_CONNECTOR_URL: credentials.connectorURL,
                        MCP_CONNECTOR_AUTH_TOKEN: credentials.connectorAuthToken,
                      },
                    }));
                  }}
                />
              </div>
            ) : null}
          </IndentedFormSection>
        ) : null}
      </OutlinedPanelSection>
      {isConfigured ? (
        <PluginCallDebugInfo
          setIsDebugInfoOpen={setIsDebugInfoOpen}
          isDebugInfoOpen={isDebugInfoOpen}
          calledFunction={calledFunction}
        />
      ) : null}
      <div className="relative grow">
        {isConfigured ? null : (
          <PreviewSettingsSection>
            <div className="font-semibold text-gray-500">
              <Trans id="Enter all required settings to start preview." />
            </div>
          </PreviewSettingsSection>
        )}
        <EmbeddedChat
          plugins={[plugin]}
          pluginsUserSettings={{
            [plugin.uuid]: variableDefaults,
          }}
          onToolCallDetailsClick={(event) => {
            setCalledFunction(event);
            setIsDebugInfoOpen(true);
          }}
        />
      </div>
    </div>
  );
}

function PreviewSettingsSection(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center absolute rounded-lg overflow-hidden z-10 inset-0 shadow-sm bg-white/90 dark:bg-black/90"
      {...props}
    />
  );
}
