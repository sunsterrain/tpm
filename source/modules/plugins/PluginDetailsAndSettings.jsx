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
var ToolboxSection6 = ToolboxSection6Import;
let useEnabledPluginsMap = LocalState("useEnabledPluginsMap");
let useUserPluginSettings = LocalState("useUserPluginSettings");
let k = {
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
    [N, S] = UserMcpConnectionsHook(),
    [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
    [enabledPluginsMap] = useEnabledPluginsMap({}),
    [P, T] = React.useState("Overview"),
    E = React.useMemo(
      () => userPluginSettings?.[plugin.id] || {},
      [userPluginSettings, plugin.id],
    ),
    A = async ({ url, authToken }) => {
      await new Promise((e) => setTimeout(e, 1e3 * Math.random() + 1e3));
      let s = new McpConnectorClient({
        url,
        authToken,
      });
      await s.ping();
    },
    L = React.useMemo(() => getPluginFunctions(plugin), [plugin]),
    D = plugin.mcpHttpPlugin ? N.find((t) => t.id === plugin.id) : null,
    R = React.useMemo(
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
                  (e) =>
                    "mcp" === e.implementationType && !e.mcpDetails?.generated,
                )
                  ? "MCP Connector"
                  : null,
                plugin.mcpHttpPlugin && D?.tools?.length ? "Tools" : null,
                !plugin.mcpHttpPlugin ? "Functions" : null,
              ]),
        ]
          .filter(Boolean)
          .map((t) => {
            var s, a;
            return {
              id: t,
              label: i18n._(_[t]),
              hasIndicator:
                "Settings" === t &&
                enabledPluginsMap[plugin.id]?.enabled &&
                ((s = plugin.userSettings),
                (a = userPluginSettings?.[plugin.id]),
                !!s &&
                  s.some((e) => {
                    if (e.required && !a?.[e.name]) return true;
                  })),
            };
          }),
      [plugin, D, enabledPluginsMap, userPluginSettings, i18n],
    ),
    M = R.find((e) => e.id === P) || R[0];
  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="shrink-0">
        {plugin.mcpHttpPlugin ? (
          <McpConnectorDialog connectionID={plugin.id} />
        ) : null}
        <TabBar
          data-element-id="plugins-settings-tab"
          tabList={R}
          selectedTab={M}
          setSelectedTab={(e) => T(e.id)}
          indicatorClassname="absolute top-[20px] end-0.5 bg-red-600 dark:bg-red-400 w-2 h-2 rounded-full"
        />
      </div>
      <div className="mt-4 flex-1 overflow-y-auto min-h-0 custom-scrollbar">
        {"Overview" === P ? (
          <div>
            {plugin.overviewMarkdown ? (
              <PluginOverview plugin={plugin} />
            ) : plugin.mcpDetails?.generated ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 px-4 py-10 text-center">
                <Trans id="yZ96aI" />
              </p>
            ) : (
              <p className="flex items-center justify-center text-slate-500 dark:text-slate-400 p-4 italic">
                <Trans id="LQLgsn" />
              </p>
            )}
          </div>
        ) : null}
        {"Settings" === P ? (
          <PluginUserSettingsForm
            entries={E}
            onSave={(t) => {
              setUserPluginSettings((s) => ({
                ...s,
                [plugin.id]: t,
              }));
            }}
            userSettings={plugin.userSettings?.map((t) =>
              PluginSettingTranslations({
                i18n,
                pluginID: plugin.id,
                setting: t,
              }),
            )}
          />
        ) : null}
        {"Tools" === P && D ? (
          <ReactJsxRuntime.Fragment>
            {D.tools?.length ? (
              <McpToolsList
                tools={D.tools || []}
                disabledToolNames={D.disabledToolNames || []}
                onChange={(e) => {
                  S((t) =>
                    t.map((t) =>
                      t.id === D.id
                        ? {
                            ...t,
                            disabledToolNames: e,
                          }
                        : t,
                    ),
                  );
                }}
              />
            ) : null}
          </ReactJsxRuntime.Fragment>
        ) : null}
        {"Functions" === P ? (
          <div className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl mt-2">
            <div className="mb-4 text-sm">
              <Trans
                id="8fB6mm"
                values={{
                  0: L.length,
                }}
              />
            </div>
            {L.map((s) => (
              <div
                className="mt-2 flex items-center justify-start gap-2"
                key={s.id}
              >
                {plugin.uuid === ToolboxSection6.f.uuid && k[s.id] ? (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center">
                    <NameView name={k[s.id]} />
                  </div>
                ) : (
                  <McpConnectorSettings type={s.implementationType} />
                )}
                <div className="font-medium text-sm">{s.name}</div>
              </div>
            ))}
          </div>
        ) : null}
        {"MCP Connector" === P ? (
          <div>
            <McpConnectorCredentialsForm
              credentials={{
                connectorURL: E.MCP_CONNECTOR_URL,
                connectorAuthToken: E.MCP_CONNECTOR_AUTH_TOKEN,
              }}
              setCredentials={(t) => {
                setUserPluginSettings((s) => ({
                  ...s,
                  [plugin.id]: {
                    ...(s[plugin.id] || {}),
                    MCP_CONNECTOR_URL: t.connectorURL,
                    MCP_CONNECTOR_AUTH_TOKEN: t.connectorAuthToken,
                  },
                }));
              }}
              connectionTestFunction={A}
            />
          </div>
        ) : null}
        {"Auth" === P ? (
          <div className="flex flex-col gap-4">
            {"AUTH_TYPE_OAUTH" !== plugin.authenticationType ||
            plugin.isServerPlugin ? null : (
              <ReactJsxRuntime.Fragment>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <Trans
                    id="18Bc3l"
                    components={{
                      0: <b />,
                    }}
                  />
                </p>
                <PluginOAuthCredentialsForm
                  getCallbackURL={getOAuthCallbackURL}
                  oauthCredentials={{
                    clientID: E.PLUGIN_OAUTH_CLIENT_ID,
                    clientSecret: E.PLUGIN_OAUTH_CLIENT_SECRET,
                  }}
                  onUpdated={(t) => {
                    setUserPluginSettings((s) => ({
                      ...s,
                      [plugin.id]: {
                        ...(s[plugin.id] || {}),
                        PLUGIN_OAUTH_CLIENT_ID: t.clientID,
                        PLUGIN_OAUTH_CLIENT_SECRET: t.clientSecret,
                      },
                    }));
                  }}
                />
              </ReactJsxRuntime.Fragment>
            )}
            <PluginOAuthAuthentication plugin={plugin} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
let O = [RemarkGfmRemarkGfm, RemarkBreaksRemarkBreaks];
let I = {
  a: ({ node, inline, className, children, ...n }) => (
    <a className={className} {...n} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
};
function PluginSkillInstructions({ plugin }) {
  let a = plugin?.skill?.body;
  return a ? (
    <div className="prose prose-sm dark:prose-invert max-w-full bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
      <MathRenderer remarkPlugins={O} components={I}>
        {a}
      </MathRenderer>
    </div>
  ) : (
    <p className="text-sm italic text-slate-500 dark:text-slate-400 p-4 text-center">
      <Trans id="TqX6uB" />
    </p>
  );
}
function PluginSkillOverview({ plugin }) {
  let a = plugin?.skill || {};
  return (
    <section className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
      <div className="text-sm prose prose-sm dark:prose-invert max-w-full">
        {a.description ? (
          <p className="whitespace-pre-wrap">{a.description}</p>
        ) : (
          <p className="italic text-slate-500 dark:text-slate-400">
            <Trans id="nsi5FV" />
          </p>
        )}
      </div>
      {a.compatibility || a.sourceURL ? (
        <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
          {a.compatibility ? (
            <div className="flex gap-2 sm:col-span-2">
              <dt className="font-semibold">
                <Trans id="Na6zmY" />
              </dt>
              <dd>{a.compatibility}</dd>
            </div>
          ) : null}
          {a.sourceURL ? (
            <div className="flex gap-2 sm:col-span-2 min-w-0">
              <dt className="font-semibold shrink-0">
                <Trans id="wdxz7K" />
              </dt>
              <dd className="min-w-0 flex-1">
                <SkillsSourceLinkView sourceURL={a.sourceURL} />
              </dd>
            </div>
          ) : null}
        </dl>
      ) : null}
    </section>
  );
}
export { PluginDetailsAndSettings };
export { PluginSkillInstructions };
export { PluginSkillOverview };
