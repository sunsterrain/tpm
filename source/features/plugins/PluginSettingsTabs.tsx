import type { Plugin, PluginSettingDefinition } from "../../shared/types";

import { McpConnectorDialog } from "./McpConnectorDialog.tsx";
import { TabBar } from "../../shared/ui/TabBar.tsx";
import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.tsx";
import { PluginOverview, PluginOAuthCredentialsForm } from "./PluginOAuthCredentialsForm.tsx";

import { Trans, useLingui } from "@lingui/react";
import { PluginUserSettingsForm } from "./PluginUserSettingsForm.tsx";
import { PluginSettingTranslations } from "./PluginSettingTranslations.ts";
import { McpToolsList } from "./McpToolsList.tsx";

import { TOOLBOX_PLUGIN } from "./Toolbox.ts";
import { documentFormatByFunctionID } from "./documentFormatByFunctionID.ts";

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
    <div className="flex flex-col h-full min-h-0">
      <div className="shrink-0">
        {plugin.mcpHttpPlugin ? <McpConnectorDialog connectionID={plugin.id} /> : null}
        <TabBar
          data-element-id="plugins-settings-tab"
          tabList={tabList}
          selectedTab={selectedTab}
          setSelectedTab={(selectedTab: any) => setSelectedTabID(selectedTab.id)}
          indicatorClassname="absolute top-[20px] end-0.5 bg-red-600 dark:bg-red-400 w-2 h-2 rounded-full"
        />
      </div>
      <ScrollingPane className="mt-4">
        {selectedTabID === "Overview" ? (
          <div>
            {plugin.overviewMarkdown ? (
              <PluginOverview plugin={plugin} />
            ) : plugin.mcpDetails?.generated ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 px-4 py-10 text-center">
                <Trans id="This plugin is powered by MCP (Model Context Protocol). Open the MCP settings to see more details." />
              </p>
            ) : (
              <p className="flex items-center justify-center text-slate-500 dark:text-slate-400 p-4 italic">
                <Trans id="Plugin overview not available" />
              </p>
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
          <div className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl mt-2">
            <div className="mb-4 text-sm">
              <Trans
                id="This plugin has {0} function(s)"
                values={{
                  0: pluginFunctions.length,
                }}
              />
            </div>
            {pluginFunctions.map((pluginFunction) => (
              <div className="flex items-center mt-2 justify-start gap-2" key={pluginFunction.id}>
                {plugin.uuid === TOOLBOX_PLUGIN.uuid &&
                documentFormatByFunctionID[pluginFunction.id] ? (
                  <div className="flex items-center justify-center h-8 w-8 shrink-0">
                    <DocumentFormatIcon name={documentFormatByFunctionID[pluginFunction.id]} />
                  </div>
                ) : (
                  <McpConnectorSettings type={pluginFunction.implementationType} />
                )}
                <div className="font-medium text-sm">{pluginFunction.name}</div>
              </div>
            ))}
          </div>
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
          <div className="flex flex-col gap-4">
            {plugin.authenticationType !== "AUTH_TYPE_OAUTH" || plugin.isServerPlugin ? null : (
              <>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <Trans
                    id="<0>OAuth Notes:</0> TypingMind is a static web app intended for single user uses, which means you will need to provide your own OAuth client and the authorization/authentication flows are all performed in the client side."
                    components={{
                      0: <b />,
                    }}
                  />
                </p>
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
          </div>
        ) : null}
      </ScrollingPane>
    </div>
  );
}
