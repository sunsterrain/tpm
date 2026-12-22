import { TabBar } from "../ui/TabBar.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { McpConnectorDialog } from "./McpConnectorDialog.jsx";
import { PluginOAuthAuthentication } from "./PluginOAuthAuthentication.jsx";
import { PluginOAuthCredentialsForm } from "./PluginOAuthCredentialsForm.jsx";
import { PluginOverview } from "./PluginOAuthCredentialsForm.jsx";
import { PluginUserSettingsForm } from "./PluginUserSettingsForm.jsx";
import { UserMcpConnectionsHook } from "./UserMcpConnectionsHook.jsx";
import * as React from "react";
import { NameView } from "./PluginOAuthCredentialsForm.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { McpConnectorClient } from "./McpConnectorClient.jsx";
import { LocalState } from "../LocalState.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "../Toolbox.jsx";
import { getOAuthCallbackURL } from "../ChatUtilities.jsx";
import { McpToolsList } from "./McpToolsList.jsx";
import { McpConnectorSettings } from "./McpConnectorSettings.jsx";
import { McpConnectorCredentialsForm } from "./McpConnectorSettings.jsx";
import { PluginSettingTranslations } from "./PluginSettingTranslations.jsx";
import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import { MathRenderer } from "../MathRenderer.jsx";
import { SkillsSourceLinkView } from "../agents/SkillInstallationDialog.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
var ToolboxSection6 = ToolboxSection6Import;
let useEnabledPluginsMap = LocalState("useEnabledPluginsMap");
let useUserPluginSettings = LocalState("useUserPluginSettings");
let options = {
  toolbox_run_js: "JavaScript",
  toolbox_run_python: "Python",
};
let _ = {
  Overview: {
    id: "6_dCYd",
  },
  Settings: {
    id: "Tz0i8g",
  },
  Auth: {
    id: "kIuOL4",
  },
  "MCP Connector": {
    id: "wIGJyX",
  },
  Tools: {
    id: "xdA_-p",
  },
  Functions: {
    id: "xANKBj",
  },
};
function PluginDetailsAndSettings({ plugin }) {
  let { i18n } = useLingui(),
    [items, callback] = UserMcpConnectionsHook(),
    [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
    [enabledPluginsMap] = useEnabledPluginsMap({}),
    [text, setText] = React.useState("Overview"),
    entries = React.useMemo(
      () => userPluginSettings?.[plugin.id] || {},
      [userPluginSettings, plugin.id],
    ),
    connectionTestFunction = async ({ url, authToken }) => {
      await new Promise((resolve) =>
        setTimeout(resolve, 1e3 * Math.random() + 1e3),
      );
      let mcpConnectorClient = new McpConnectorClient({
        url,
        authToken,
      });
      await mcpConnectorClient.ping();
    },
    items2 = React.useMemo(() => getPluginFunctions(plugin), [plugin]),
    value = plugin.mcpHttpPlugin
      ? items.find((item) => item.id === plugin.id)
      : null,
    tabList = React.useMemo(
      () =>
        [
          "Overview",
          ...(plugin.isOrgPlugin
            ? plugin.isServerPlugin
              ? [
                  "AUTH_TYPE_OAUTH" === plugin.authenticationType
                    ? "Auth"
                    : null,
                ]
              : [
                  plugin.userSettings ? "Settings" : null,
                  "AUTH_TYPE_OAUTH" === plugin.authenticationType
                    ? "Auth"
                    : null,
                ]
            : [
                plugin.userSettings ? "Settings" : null,
                "AUTH_TYPE_OAUTH" === plugin.authenticationType ? "Auth" : null,
                getPluginFunctions(plugin).find(
                  (item) =>
                    "mcp" === item.implementationType &&
                    !item.mcpDetails?.generated,
                )
                  ? "MCP Connector"
                  : null,
                plugin.mcpHttpPlugin && value?.tools?.length ? "Tools" : null,
                !plugin.mcpHttpPlugin ? "Functions" : null,
              ]),
        ]
          .filter(Boolean)
          .map((item) => {
            var items3, userPluginSetting;
            return {
              id: item,
              label: i18n._(_[item]),
              hasIndicator:
                "Settings" === item &&
                enabledPluginsMap[plugin.id]?.enabled &&
                ((items3 = plugin.userSettings),
                (userPluginSetting = userPluginSettings?.[plugin.id]),
                !!items3 &&
                  items3.some((item2) => {
                    if (item2.required && !userPluginSetting?.[item2.name])
                      return true;
                  })),
            };
          }),
      [plugin, value, enabledPluginsMap, userPluginSettings, i18n],
    ),
    found = tabList.find((item) => item.id === text) || tabList[0];
  return (
    <Stack layout="column" fullHeight minHeightZero>
      <Stack noShrink>
        {plugin.mcpHttpPlugin ? (
          <McpConnectorDialog connectionID={plugin.id} />
        ) : null}
        <TabBar
          data-element-id="plugins-settings-tab"
          tabList={tabList}
          selectedTab={found}
          setSelectedTab={(value2) => setText(value2.id)}
          indicatorClassname="absolute top-[20px] end-0.5 bg-red-600 dark:bg-red-400 w-2 h-2 rounded-full"
        />
      </Stack>
      <Stack mt="4" grow overflow="yAuto" minHeightZero scrollbar>
        {"Overview" === text ? (
          <div>
            {plugin.overviewMarkdown ? (
              <PluginOverview plugin={plugin} />
            ) : plugin.mcpDetails?.generated ? (
              <Text
                as="p"
                scale="sm"
                tone="soft"
                px="4"
                py="10"
                layout="center"
              >
                <Trans id="yZ96aI" />
              </Text>
            ) : (
              <Text
                as="p"
                layout="row"
                className="justify-center"
                tone="soft"
                padding="4"
                italic
              >
                <Trans id="LQLgsn" />
              </Text>
            )}
          </div>
        ) : null}
        {"Settings" === text ? (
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
        {"Tools" === text && value ? (
          <ReactJsxRuntime.Fragment>
            {value.tools?.length ? (
              <McpToolsList
                tools={value.tools || []}
                disabledToolNames={value.disabledToolNames || []}
                onChange={(event) => {
                  callback((items3) =>
                    items3.map((item) =>
                      item.id === value.id
                        ? {
                            ...item,
                            disabledToolNames: event,
                          }
                        : item,
                    ),
                  );
                }}
              />
            ) : null}
          </ReactJsxRuntime.Fragment>
        ) : null}
        {"Functions" === text ? (
          <Stack
            className="bg-slate-50 dark:bg-white/5"
            padding="4"
            rounded="xl"
            mt="2"
          >
            <Stack mb="4" textSize="sm">
              <Trans
                id="8fB6mm"
                values={{
                  0: items2.length,
                }}
              />
            </Stack>
            {items2.map((item) => (
              <Stack
                mt="2"
                layout="row"
                align="center"
                justify="start"
                gap="2"
                key={item.id}
              >
                {plugin.uuid === ToolboxSection6.f.uuid && options[item.id] ? (
                  <Stack
                    layout="row"
                    className="h-8 w-8"
                    noShrink
                    align="center"
                    justify="center"
                  >
                    <NameView name={options[item.id]} />
                  </Stack>
                ) : (
                  <McpConnectorSettings type={item.implementationType} />
                )}
                <Stack weight="medium" textSize="sm">
                  {item.name}
                </Stack>
              </Stack>
            ))}
          </Stack>
        ) : null}
        {"MCP Connector" === text ? (
          <div>
            <McpConnectorCredentialsForm
              credentials={{
                connectorURL: entries.MCP_CONNECTOR_URL,
                connectorAuthToken: entries.MCP_CONNECTOR_AUTH_TOKEN,
              }}
              setCredentials={(value2) => {
                setUserPluginSettings((previousUserPluginSettings) => ({
                  ...previousUserPluginSettings,
                  [plugin.id]: {
                    ...(previousUserPluginSettings[plugin.id] || {}),
                    MCP_CONNECTOR_URL: value2.connectorURL,
                    MCP_CONNECTOR_AUTH_TOKEN: value2.connectorAuthToken,
                  },
                }));
              }}
              connectionTestFunction={connectionTestFunction}
            />
          </div>
        ) : null}
        {"Auth" === text ? (
          <Stack layout="column" gap="4">
            {"AUTH_TYPE_OAUTH" !== plugin.authenticationType ||
            plugin.isServerPlugin ? null : (
              <ReactJsxRuntime.Fragment>
                <Text as="p" scale="xs" tone="soft">
                  <Trans
                    id="18Bc3l"
                    components={{
                      0: <b />,
                    }}
                  />
                </Text>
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
              </ReactJsxRuntime.Fragment>
            )}
            <PluginOAuthAuthentication plugin={plugin} />
          </Stack>
        ) : null}
      </Stack>
    </Stack>
  );
}
let remarkPlugins = [RemarkGfmRemarkGfm, RemarkBreaksRemarkBreaks];
let components = {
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
  let body = plugin?.skill?.body;
  return body ? (
    <div className="prose prose-sm dark:prose-invert max-w-full bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
      <MathRenderer remarkPlugins={remarkPlugins} components={components}>
        {body}
      </MathRenderer>
    </div>
  ) : (
    <Text as="p" scale="sm" italic tone="soft" padding="4" layout="center">
      <Trans id="TqX6uB" />
    </Text>
  );
}
function PluginSkillOverview({ plugin }) {
  let skill = plugin?.skill || {};
  return (
    <section className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
      <div className="text-sm prose prose-sm dark:prose-invert max-w-full">
        {skill.description ? (
          <p className="whitespace-pre-wrap">{skill.description}</p>
        ) : (
          <Text as="p" italic tone="soft">
            <Trans id="nsi5FV" />
          </Text>
        )}
      </div>
      {skill.compatibility || skill.sourceURL ? (
        <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
          {skill.compatibility ? (
            <Stack layout="row" gap="2" className="sm:col-span-2">
              <dt className="font-semibold">
                <Trans id="Na6zmY" />
              </dt>
              <dd>{skill.compatibility}</dd>
            </Stack>
          ) : null}
          {skill.sourceURL ? (
            <Stack layout="row" gap="2" className="sm:col-span-2" minZero>
              <dt className="font-semibold shrink-0">
                <Trans id="wdxz7K" />
              </dt>
              <dd className="min-w-0 flex-1">
                <SkillsSourceLinkView sourceURL={skill.sourceURL} />
              </dd>
            </Stack>
          ) : null}
        </dl>
      ) : null}
    </section>
  );
}
export { PluginDetailsAndSettings };
export { PluginSkillInstructions };
export { PluginSkillOverview };
