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
import { useState } from "react";

import { Column } from "../../shared/ui/Column.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";

import { Box } from "../../shared/ui/Box.tsx";
import { CollapsedChevron } from "../../shared/ui/icons/CollapsedChevron.tsx";
import { ExpandedChevron } from "./ui/ExpandedChevron.tsx";
import { IndentedFormSection } from "./ui/IndentedFormSection.tsx";
import { OutlinedPanelSection } from "./ui/OutlinedPanelSection.tsx";
import { PreviewSectionButton } from "./ui/PreviewSectionButton.tsx";
import { SettingCountBadge } from "./ui/SettingCountBadge.tsx";
import { PreviewSettingsSection, SettingsRequiredText } from "./PluginPreviewElements.tsx";

export function PluginPreview({ plugin }: { plugin: Plugin }) {
  const { i18n, _ } = useLingui();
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
    <Column fullHeight gap="4">
      <OutlinedPanelSection>
        <SplitRow gap="2">
          <PreviewSectionButton
            data-element-id="plugins-preview-settings-button"
            onClick={() => setAreSettingsOpen((previousState) => !previousState)}
            minWidthNone
          >
            {areSettingsOpen ? <ExpandedChevron /> : <CollapsedChevron />}
            <span>
              <Trans id="xWsR91" /* Plugin settings */ />
            </span>
            <SettingCountBadge theme="default-light">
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
            </SettingCountBadge>
            {isConfigured ? null : <Box box="2" rounded="full" fill="dot" />}
          </PreviewSectionButton>
          {isConfigured ? null : (
            <SettingsRequiredText>
              <Trans id="lbiCCY" /* Settings required */ />
            </SettingsRequiredText>
          )}
        </SplitRow>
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
      <Box position="relative" growToFill>
        {isConfigured ? null : (
          <PreviewSettingsSection>
            <Box weight="semibold" tone="captionGray">
              <Trans id="Nyr9NK" /* Enter all required settings to start preview. */ />
            </Box>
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
      </Box>
    </Column>
  );
}
