import { TabBar } from "../ui/TabBar.jsx";
import { useLingui, Trans } from "@lingui/react";
import { McpConnectorDialog } from "./McpConnectorDialog.jsx";
import { PluginOAuthAuthentication } from "./PluginOAuthAuthentication.jsx";
import {
  PluginOAuthCredentialsForm,
  PluginOverview,
  NameView,
} from "./PluginOAuthCredentialsForm.jsx";
import { PluginUserSettingsForm } from "./PluginUserSettingsForm.jsx";
import { useUserMcpConnections } from "./UserMcpConnectionsHook.jsx";
import { useMemo, useState } from "react";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { McpConnectorClient } from "./McpConnectorClient.jsx";
import { createPersistedState } from "../LocalState.jsx";
import { TOOLBOX_PLUGIN } from "../Toolbox.jsx";
import { getOAuthCallbackURL } from "../ChatUtilities.jsx";
import { McpToolsList } from "./McpToolsList.jsx";
import {
  McpConnectorSettings,
  McpConnectorCredentialsForm,
} from "./McpConnectorSettings.jsx";
import { PluginSettingTranslations } from "./PluginSettingTranslations.jsx";
import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import { MathRenderer } from "../MathRenderer.jsx";
import { SkillsSourceLinkView } from "../agents/SkillInstallationDialog.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
const useEnabledPluginsMap = createPersistedState("useEnabledPluginsMap");
const useUserPluginSettings = createPersistedState("useUserPluginSettings");
const options = {
  toolbox_run_js: "JavaScript",
  toolbox_run_python: "Python",
};
const _ = {
  Overview: {
    id: "6_dCYd" /* Overview */,
  },
  Settings: {
    id: "Tz0i8g" /* Settings */,
  },
  Auth: {
    id: "kIuOL4" /* Auth */,
  },
  "MCP Connector": {
    id: "wIGJyX" /* MCP Connector */,
  },
  Tools: {
    id: "xdA_-p" /* Tools */,
  },
  Functions: {
    id: "xANKBj" /* Functions */,
  },
};
function PluginDetailsAndSettings({ plugin }) {
  const { i18n } = useLingui();
  const [userMcpConnections, setUserMcpConnections] = useUserMcpConnections();
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({});
  const [enabledPluginsMap] = useEnabledPluginsMap({});
  const [id, setId] = useState("Overview");
  const entries = useMemo(
    () => userPluginSettings?.[plugin.id] || {},
    [userPluginSettings, plugin.id],
  );
  const connectionTestFunction = async ({ url, authToken }) => {
    await new Promise((resolve) =>
      setTimeout(resolve, 1e3 * Math.random() + 1e3),
    );
    const mcpConnectorClient = new McpConnectorClient({
      url,
      authToken,
    });
    await mcpConnectorClient.ping();
  };
  const getPluginFunctions2 = useMemo(
    () => getPluginFunctions(plugin),
    [plugin],
  );
  const userMcpConnection = plugin.mcpHttpPlugin
    ? userMcpConnections.find((item) => item.id === plugin.id)
    : null;
  const tabList = useMemo(
    () =>
      [
        "Overview",
        ...(plugin.isOrgPlugin
          ? plugin.isServerPlugin
            ? [plugin.authenticationType === "AUTH_TYPE_OAUTH" ? "Auth" : null]
            : [
                plugin.userSettings ? "Settings" : null,
                plugin.authenticationType === "AUTH_TYPE_OAUTH" ? "Auth" : null,
              ]
          : [
              plugin.userSettings ? "Settings" : null,
              plugin.authenticationType === "AUTH_TYPE_OAUTH" ? "Auth" : null,
              getPluginFunctions(plugin).find(
                (pluginFunction) =>
                  pluginFunction.implementationType === "mcp" &&
                  !pluginFunction.mcpDetails?.generated,
              )
                ? "MCP Connector"
                : null,
              plugin.mcpHttpPlugin && userMcpConnection?.tools?.length
                ? "Tools"
                : null,
              !plugin.mcpHttpPlugin ? "Functions" : null,
            ]),
      ]
        .filter(Boolean)
        .map((item) => {
          let userSettings;
          let userPluginSetting;
          return {
            id: item,
            label: i18n._(_[item]),
            hasIndicator:
              item === "Settings" &&
              enabledPluginsMap[plugin.id]?.enabled &&
              ((userSettings = plugin.userSettings),
              (userPluginSetting = userPluginSettings?.[plugin.id]),
              !!userSettings &&
                userSettings.some((userSetting) => {
                  if (
                    userSetting.required &&
                    !userPluginSetting?.[userSetting.name]
                  )
                    return true;
                })),
          };
        }),
    [plugin, userMcpConnection, enabledPluginsMap, userPluginSettings, i18n],
  );
  const found = tabList.find((tab) => tab.id === id) || tabList[0];
  return (
    <Column fullHeight minHeightZero>
      <Stack noShrink>
        {plugin.mcpHttpPlugin ? (
          <McpConnectorDialog connectionID={plugin.id} />
        ) : null}
        <TabBar
          data-element-id="plugins-settings-tab"
          tabList={tabList}
          selectedTab={found}
          setSelectedTab={(selectedTab) => setId(selectedTab.id)}
          indicatorClassname="absolute top-[20px] end-0.5 bg-red-600 dark:bg-red-400 w-2 h-2 rounded-full"
        />
      </Stack>
      <Stack mt="4" grow overflow="yAuto" minHeightZero scrollbar>
        {id === "Overview" ? (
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
              <Paragraph
                layout="row"
                className="justify-center"
                tone="soft"
                padding="4"
                italic
              >
                <Trans id="LQLgsn" /* Plugin overview not available */ />
              </Paragraph>
            )}
          </div>
        ) : null}
        {id === "Settings" ? (
          <PluginUserSettingsForm
            entries={entries}
            onSave={(event) => {
              setUserPluginSettings((previousUserPluginSettings) => ({
                ...previousUserPluginSettings,
                [plugin.id]: event,
              }));
            }}
            userSettings={plugin.userSettings?.map((userSetting) =>
              PluginSettingTranslations({
                i18n,
                pluginID: plugin.id,
                setting: userSetting,
              }),
            )}
          />
        ) : null}
        {id === "Tools" && userMcpConnection ? (
          <>
            {userMcpConnection.tools?.length ? (
              <McpToolsList
                tools={userMcpConnection.tools || []}
                disabledToolNames={userMcpConnection.disabledToolNames || []}
                onChange={(event) => {
                  setUserMcpConnections((previousUserMcpConnections) =>
                    previousUserMcpConnections.map(
                      (previousUserMcpConnection) =>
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
        {id === "Functions" ? (
          <Stack
            className="bg-slate-50 dark:bg-white/5"
            padding="4"
            rounded="xl"
            mt="2"
          >
            <Stack mb="4" textSize="sm">
              <Trans
                id="8fB6mm"
                /* This plugin has {0} function(s) */ values={{
                  0: getPluginFunctions2.length,
                }}
              />
            </Stack>
            {getPluginFunctions2.map((getPluginFunction) => (
              <Row mt="2" justify="start" gap="2" key={getPluginFunction.id}>
                {plugin.uuid === TOOLBOX_PLUGIN.uuid &&
                options[getPluginFunction.id] ? (
                  <CenteredRow className="h-8 w-8" noShrink>
                    <NameView name={options[getPluginFunction.id]} />
                  </CenteredRow>
                ) : (
                  <McpConnectorSettings
                    type={getPluginFunction.implementationType}
                  />
                )}
                <Stack weight="medium" textSize="sm">
                  {getPluginFunction.name}
                </Stack>
              </Row>
            ))}
          </Stack>
        ) : null}
        {id === "MCP Connector" ? (
          <div>
            <McpConnectorCredentialsForm
              credentials={{
                connectorURL: entries.MCP_CONNECTOR_URL,
                connectorAuthToken: entries.MCP_CONNECTOR_AUTH_TOKEN,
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
        {id === "Auth" ? (
          <Column gap="4">
            {plugin.authenticationType !== "AUTH_TYPE_OAUTH" ||
            plugin.isServerPlugin ? null : (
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
                    clientID: entries.PLUGIN_OAUTH_CLIENT_ID,
                    clientSecret: entries.PLUGIN_OAUTH_CLIENT_SECRET,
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
      </Stack>
    </Column>
  );
}
const remarkPlugins = [RemarkGfmRemarkGfm, RemarkBreaksRemarkBreaks];
const components = {
  a: ({ node, inline, className, children, ...rest }) => (
    <a
      className={className}
      {...rest}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ),
};
function PluginSkillInstructions({ plugin }) {
  const body = plugin?.skill?.body;
  return body ? (
    <div className="prose prose-sm dark:prose-invert max-w-full bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
      <MathRenderer remarkPlugins={remarkPlugins} components={components}>
        {body}
      </MathRenderer>
    </div>
  ) : (
    <Paragraph scale="sm" italic tone="soft" padding="4" layout="center">
      <Trans id="TqX6uB" /* This skill has no instructions. */ />
    </Paragraph>
  );
}
function PluginSkillOverview({ plugin }) {
  const skill = plugin?.skill || {};
  return (
    <section className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
      <div className="text-sm prose prose-sm dark:prose-invert max-w-full">
        {skill.description ? (
          <p className="whitespace-pre-wrap">{skill.description}</p>
        ) : (
          <Paragraph italic tone="soft">
            <Trans id="nsi5FV" /* No description provided. */ />
          </Paragraph>
        )}
      </div>
      {skill.compatibility || skill.sourceURL ? (
        <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
          {skill.compatibility ? (
            <Row gap="2" className="sm:col-span-2" align="none">
              <dt className="font-semibold">
                <Trans id="Na6zmY" /* Compatibility */ />
              </dt>
              <dd>{skill.compatibility}</dd>
            </Row>
          ) : null}
          {skill.sourceURL ? (
            <Row gap="2" className="sm:col-span-2" minZero align="none">
              <dt className="font-semibold shrink-0">
                <Trans id="wdxz7K" /* Source */ />
              </dt>
              <dd className="min-w-0 flex-1">
                <SkillsSourceLinkView sourceURL={skill.sourceURL} />
              </dd>
            </Row>
          ) : null}
        </dl>
      ) : null}
    </section>
  );
}
export { PluginDetailsAndSettings };
export { PluginSkillInstructions };
export { PluginSkillOverview };
