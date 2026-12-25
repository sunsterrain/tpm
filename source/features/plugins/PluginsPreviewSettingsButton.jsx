import { useCachedPluginPreviewSettings } from "./pluginPreferences.js";
import { EmbeddedChat } from "../chat/sharing/EmbeddedChat.jsx";
import { McpConnectorCredentialsForm } from "./McpConnectorSettings.jsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.jsx";
import { PluginSettingTranslations } from "./PluginSettingTranslations.js";
import { PluginUserSettingsForm } from "./PluginUserSettingsForm.jsx";
import { resolveVariableDefaults } from "./Toolbox.js";
import { hasRequiredPluginSettings } from "./pluginDefinitions.js";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { SemiboldSmallText } from "../../shared/ui/common/SemiboldSmallText.jsx";
import { CodeOutput } from "../../shared/ui/common/CodeOutput.jsx";
import { RedSemiboldText } from "../../shared/ui/common/RedSemiboldText.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { CollapsedChevron } from "../../shared/ui/icons/CollapsedChevron.jsx";
import { ExpandedChevron } from "../../shared/ui/icons/ExpandedChevron.jsx";
import { IndentedFormSection } from "../../shared/ui/layout/IndentedFormSection.jsx";
import { OutlinedPanelSection } from "../../shared/ui/layout/OutlinedPanelSection.jsx";
import { PreviewSectionButton } from "../../shared/ui/buttons/PreviewSectionButton.jsx";
import { SettingCountBadge } from "../../shared/ui/common/SettingCountBadge.jsx";
import {
  PluginErrorDetails,
  PreviewSettingsHint,
  PreviewSettingsSection,
  SettingsRequiredText,
} from "./PluginsPreviewSettingsButtonElements.jsx";

export function PluginsPreviewSettingsButton({ plugin }) {
  const { i18n, _ } = useLingui();
  const [cachedPluginPreviewSettings, setCachedPluginPreviewSettings] =
    useCachedPluginPreviewSettings({});
  const [calledFunction, setCalledFunction] = useState(null);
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
      <OutlinedPanelSection>
        <SplitRow gap="2">
          <PreviewSectionButton
            data-element-id="plugins-preview-settings-button"
            onClick={() =>
              setAreSettingsOpen((previousState) => !previousState)
            }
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
            {hasRequiredPluginSettingsResult ? null : (
              <Box box="2" rounded="full" fill="dot" />
            )}
          </PreviewSectionButton>
          {hasRequiredPluginSettingsResult ? null : (
            <SettingsRequiredText>
              <Trans id="lbiCCY" /* Settings required */ />
            </SettingsRequiredText>
          )}
        </SplitRow>
        {areSettingsOpen ? (
          <IndentedFormSection>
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
          </IndentedFormSection>
        ) : null}
      </OutlinedPanelSection>
      {hasRequiredPluginSettingsResult ? (
        <OutlinedPanelSection>
          <PreviewSectionButton
            data-element-id="plugins-preview-debug-button"
            onClick={() =>
              setShowChevronRightIcon((previousFlag) => !previousFlag)
            }
            fullWidth
          >
            {showChevronRightIcon ? <ExpandedChevron /> : <CollapsedChevron />}
            <span>
              <Trans id="a5Zg1q" /* Debug info */ />
            </span>
          </PreviewSectionButton>
          {showChevronRightIcon ? (
            calledFunction ? (
              <IndentedFormSection>
                {calledFunction.functionArguments ? (
                  <Stack space="2">
                    <SemiboldSmallText>
                      <Trans id="lw9tGO" /* Input: */ />
                    </SemiboldSmallText>
                    <CodeOutput>
                      <code>
                        {JSON.stringify(
                          calledFunction.functionArguments,
                          null,
                          2,
                        )}
                      </code>
                    </CodeOutput>
                  </Stack>
                ) : null}
                {calledFunction.error ? (
                  <Stack space="2">
                    <RedSemiboldText>
                      <Trans id="4BITzH" /* Error: */ />
                    </RedSemiboldText>
                    <PluginErrorDetails>
                      <code>
                        {typeof calledFunction.error == "string"
                          ? calledFunction.error
                          : JSON.stringify(calledFunction.error, null, 2)}
                      </code>
                    </PluginErrorDetails>
                  </Stack>
                ) : null}
                {calledFunction.toolResponse ? (
                  <Stack space="2">
                    <SemiboldSmallText>
                      <Trans id="xmmt-l" /* Output: */ />
                    </SemiboldSmallText>
                    <CodeOutput>
                      <code>
                        {typeof calledFunction.toolResponse == "string"
                          ? calledFunction.toolResponse
                          : JSON.stringify(
                              calledFunction.toolResponse,
                              null,
                              2,
                            )}
                      </code>
                    </CodeOutput>
                  </Stack>
                ) : null}
              </IndentedFormSection>
            ) : (
              <PreviewSettingsHint>
                <Trans
                  id="PLLAHC" /* Click on a plugin call in the chat message to see debug info. */
                />
              </PreviewSettingsHint>
            )
          ) : null}
        </OutlinedPanelSection>
      ) : null}
      <Box position="relative" growToFill>
        {hasRequiredPluginSettingsResult ? null : (
          <PreviewSettingsSection>
            <Box weight="semibold" tone="captionGray">
              <Trans
                id="Nyr9NK" /* Enter all required settings to start preview. */
              />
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
            setShowChevronRightIcon(true);
          }}
        />
      </Box>
    </Column>
  );
}
