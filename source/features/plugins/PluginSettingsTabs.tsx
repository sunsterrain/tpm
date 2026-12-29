import type { Plugin, PluginSettingDefinition } from "../../shared/types";
import { Column } from "../../shared/ui/Column.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { McpConnectorDialog } from "./McpConnectorDialog.tsx";
import { TabBar } from "../../shared/ui/TabBar.tsx";
import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.tsx";
import { PluginOverview, PluginOAuthCredentialsForm } from "./PluginOAuthCredentialsForm.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Trans, useLingui } from "@lingui/react";
import { PluginUserSettingsForm } from "./PluginUserSettingsForm.tsx";
import { PluginSettingTranslations } from "./PluginSettingTranslations.ts";
import { McpToolsList } from "./McpToolsList.tsx";
import { PluginFunctionsSummary } from "./PluginDetailsAndSettingsElements.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { TOOLBOX_PLUGIN } from "./Toolbox.ts";
import { documentFormatByFunctionID } from "./documentFormatByFunctionID.ts";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { DocumentFormatIcon } from "./documentFormatFeatures.tsx";
import { McpConnectorSettings, McpConnectorCredentialsForm } from "./McpConnectorSettings.tsx";
import { getOAuthCallbackURL } from "./pluginConnections.ts";
import { PluginOAuthAuthentication } from "./PluginOAuthAuthentication.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PluginSettingsTabsProps {
  plugin: Plugin;
  tabList: { id: string | null; label: string; hasIndicator: boolean }[];
  selectedTab: { id: string | null; label: string; hasIndicator: boolean };
  setSelectedTabID: Dispatch<SetStateAction<string>>;
  selectedTabID: string;
  pluginSettings: any;
  setUserPluginSettings: (nextStateOrUpdater: (previousUserPluginSettings: any) => any) => void;
  userMcpConnection: any;
  setUserMcpConnections: (
    connectionsOrUpdater: (previousUserMcpConnections: any[]) => any[],
  ) => void;
  pluginFunctions: Record<string, any>[];
  connectionTestFunction: (value: { url: string; authToken: string }) => void;
}

export function PluginSettingsTabs({
  plugin,
  tabList,
  selectedTab,
  setSelectedTabID,
  selectedTabID,
  pluginSettings,
  setUserPluginSettings,
  userMcpConnection,
  setUserMcpConnections,
  pluginFunctions,
  connectionTestFunction,
}: PluginSettingsTabsProps) {
  const { i18n } = useLingui();
  return (
    <Column fullHeight minHeightZero>
      <Stack noShrink>
        {plugin.mcpHttpPlugin ? <McpConnectorDialog connectionID={plugin.id} /> : null}
        <TabBar
          data-element-id="plugins-settings-tab"
          tabList={tabList}
          selectedTab={selectedTab}
          setSelectedTab={(selectedTab: any) => setSelectedTabID(selectedTab.id)}
          indicatorClassname="absolute top-[20px] end-0.5 bg-red-600 dark:bg-red-400 w-2 h-2 rounded-full"
        />
      </Stack>
      <ScrollingPane mt="4">
        {selectedTabID === "Overview" ? (
          <div>
            {plugin.overviewMarkdown ? (
              <PluginOverview plugin={plugin} />
            ) : plugin.mcpDetails?.generated ? (
              <Paragraph scale="sm" tone="soft" px="4" py="10" layout="center">
                <Trans
                  id="yZ96aI" /* This plugin is powered by MCP (Model Context Protocol). Open the MCP settings to see more... */
                />
              </Paragraph>
            ) : (
              <Paragraph layout="row" justify="center" tone="soft" padding="4" italic>
                <Trans id="LQLgsn" /* Plugin overview not available */ />
              </Paragraph>
            )}
          </div>
        ) : null}
        {selectedTabID === "Settings" ? (
          <PluginUserSettingsForm
            entries={pluginSettings}
            onSave={(event) => {
              setUserPluginSettings((previousUserPluginSettings) => ({
                ...previousUserPluginSettings,
                [plugin.id]: event,
              }));
            }}
            userSettings={(plugin.userSettings as PluginSettingDefinition[] | undefined)?.map(
              (userSetting) =>
                PluginSettingTranslations({
                  i18n,
                  pluginID: plugin.id,
                  setting: userSetting,
                }),
            )}
          />
        ) : null}
        {selectedTabID === "Tools" && userMcpConnection ? (
          <>
            {userMcpConnection.tools?.length ? (
              <McpToolsList
                tools={userMcpConnection.tools || []}
                disabledToolNames={userMcpConnection.disabledToolNames || []}
                onChange={(event) => {
                  setUserMcpConnections((previousUserMcpConnections) =>
                    previousUserMcpConnections.map((previousUserMcpConnection) =>
                      previousUserMcpConnection.id === userMcpConnection.id
                        ? {
                            ...previousUserMcpConnection,
                            disabledToolNames: event,
                          }
                        : previousUserMcpConnection,
                    ),
                  );
                }}
              />
            ) : null}
          </>
        ) : null}
        {selectedTabID === "Functions" ? (
          <PluginFunctionsSummary>
            <Stack mb="4" textSize="sm">
              <Trans
                id="8fB6mm"
                /* This plugin has {0} function(s) */ values={{
                  0: pluginFunctions.length,
                }}
              />
            </Stack>
            {pluginFunctions.map((pluginFunction) => (
              <Row mt="2" justify="start" gap="2" key={pluginFunction.id}>
                {plugin.uuid === TOOLBOX_PLUGIN.uuid &&
                documentFormatByFunctionID[pluginFunction.id] ? (
                  <CenteredRow box="8" noShrink>
                    <DocumentFormatIcon name={documentFormatByFunctionID[pluginFunction.id]} />
                  </CenteredRow>
                ) : (
                  <McpConnectorSettings type={pluginFunction.implementationType} />
                )}
                <Stack weight="medium" textSize="sm">
                  {pluginFunction.name}
                </Stack>
              </Row>
            ))}
          </PluginFunctionsSummary>
        ) : null}
        {selectedTabID === "MCP Connector" ? (
          <div>
            <McpConnectorCredentialsForm
              credentials={{
                connectorURL: pluginSettings.MCP_CONNECTOR_URL,
                connectorAuthToken: pluginSettings.MCP_CONNECTOR_AUTH_TOKEN,
              }}
              setCredentials={(credentials) => {
                setUserPluginSettings((previousUserPluginSettings) => ({
                  ...previousUserPluginSettings,
                  [plugin.id]: {
                    ...(previousUserPluginSettings[plugin.id] || {}),
                    MCP_CONNECTOR_URL: credentials.connectorURL,
                    MCP_CONNECTOR_AUTH_TOKEN: credentials.connectorAuthToken,
                  },
                }));
              }}
              connectionTestFunction={connectionTestFunction}
            />
          </div>
        ) : null}
        {selectedTabID === "Auth" ? (
          <Column gap="4">
            {plugin.authenticationType !== "AUTH_TYPE_OAUTH" || plugin.isServerPlugin ? null : (
              <>
                <Paragraph scale="xs" tone="soft">
                  <Trans
                    id="18Bc3l"
                    /* <0>OAuth Notes:</0> TypingMind is a static web app intended for single user uses, which me... */ components={{
                      0: <b />,
                    }}
                  />
                </Paragraph>
                <PluginOAuthCredentialsForm
                  getCallbackURL={getOAuthCallbackURL}
                  oauthCredentials={{
                    clientID: pluginSettings.PLUGIN_OAUTH_CLIENT_ID,
                    clientSecret: pluginSettings.PLUGIN_OAUTH_CLIENT_SECRET,
                  }}
                  onUpdated={(event) => {
                    setUserPluginSettings((previousUserPluginSettings) => ({
                      ...previousUserPluginSettings,
                      [plugin.id]: {
                        ...(previousUserPluginSettings[plugin.id] || {}),
                        PLUGIN_OAUTH_CLIENT_ID: event.clientID,
                        PLUGIN_OAUTH_CLIENT_SECRET: event.clientSecret,
                      },
                    }));
                  }}
                />
              </>
            )}
            <PluginOAuthAuthentication plugin={plugin} />
          </Column>
        ) : null}
      </ScrollingPane>
    </Column>
  );
}
