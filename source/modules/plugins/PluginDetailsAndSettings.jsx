import { TabBar } from "../ui/TabBar.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { McpConnectorDialogApi as McpConnectorDialogApiImport } from "./McpConnectorDialog.jsx";
import { PluginOAuthAuthenticationApi as PluginOAuthAuthenticationApiImport } from "./PluginOAuthAuthentication.jsx";
import { PluginOAuthCredentialsFormApi as PluginOAuthCredentialsFormApiImport } from "./PluginOAuthCredentialsForm.jsx";
import { PluginOAuthCredentialsFormSection1 as PluginOAuthCredentialsFormSection1Import } from "./PluginOAuthCredentialsForm.jsx";
import { PluginUserSettingsFormApi as PluginUserSettingsFormApiImport } from "./PluginUserSettingsForm.jsx";
import { UserMcpConnectionsHookApi as UserMcpConnectionsHookApiImport } from "./UserMcpConnectionsHook.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { TabBarApi as TabBarApiImport } from "../ui/TabBar.jsx";
import { PluginOAuthCredentialsFormSection2 as PluginOAuthCredentialsFormSection2Import } from "./PluginOAuthCredentialsForm.jsx";
import { ChatStorageSection1 as ChatStorageSection1Import } from "../ChatStorage.jsx";
import { McpConnectorClientApi as McpConnectorClientApiImport } from "./McpConnectorClient.jsx";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "../Toolbox.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { McpToolsListApi as McpToolsListApiImport } from "./McpToolsList.jsx";
import { McpConnectorSettingsApi as McpConnectorSettingsApiImport } from "./McpConnectorSettings.jsx";
import { McpConnectorSettingsSection1 as McpConnectorSettingsSection1Import } from "./McpConnectorSettings.jsx";
import { PluginSettingTranslationsApi as PluginSettingTranslationsApiImport } from "./PluginSettingTranslations.jsx";
import * as RemarkBreaksPackage from "remark-breaks";
const RemarkBreaksImport = {
  f: RemarkBreaksPackage["default"]
};
import * as RemarkGfmPackage from "remark-gfm";
const RemarkGfmImport = {
  f: RemarkGfmPackage["default"]
};
import { MathRendererApi as MathRendererApiImport } from "../MathRenderer.jsx";
import { SkillInstallationDialogSection4 as SkillInstallationDialogSection4Import } from "../agents/SkillInstallationDialog.jsx";
let PluginDetailsAndSettingsApi;
let PluginDetailsAndSettingsSection2;
let PluginDetailsAndSettingsSection1;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var McpConnectorDialogApi = McpConnectorDialogApiImport;
var PluginOAuthAuthenticationApi = PluginOAuthAuthenticationApiImport;
var PluginOAuthCredentialsFormApi = PluginOAuthCredentialsFormApiImport;
var PluginOAuthCredentialsFormSection1 = PluginOAuthCredentialsFormSection1Import;
var PluginUserSettingsFormApi = PluginUserSettingsFormApiImport;
var UserMcpConnectionsHookApi = UserMcpConnectionsHookApiImport;
var React = ReactImport;
var TabBarApi = TabBarApiImport;
var PluginOAuthCredentialsFormSection2 = PluginOAuthCredentialsFormSection2Import;
var ChatStorageSection1 = ChatStorageSection1Import;
var McpConnectorClientApi = McpConnectorClientApiImport;
var LocalStateApi = LocalStateApiImport;
var ToolboxSection6 = ToolboxSection6Import;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var McpToolsListApi = McpToolsListApiImport;
var McpConnectorSettingsApi = McpConnectorSettingsApiImport;
var McpConnectorSettingsSection1 = McpConnectorSettingsSection1Import;
var PluginSettingTranslationsApi = PluginSettingTranslationsApiImport;
let useEnabledPluginsMap = (0, LocalStateApi.f)("useEnabledPluginsMap");
let useUserPluginSettings = (0, LocalStateApi.f)("useUserPluginSettings");
let k = {
  toolbox_run_js: "JavaScript",
  toolbox_run_python: "Python"
};
let _ = {
  Overview: {
    id: "6_dCYd"
  },
  Settings: {
    id: "Tz0i8g"
  },
  Auth: {
    id: "kIuOL4"
  },
  "MCP Connector": {
    id: "wIGJyX"
  },
  Tools: {
    id: "xdA_-p"
  },
  Functions: {
    id: "xANKBj"
  }
};
PluginDetailsAndSettingsApi = {
  f: function ({
    plugin
  }) {
    let {
        i18n
      } = (0, LinguiReact.z)(),
      [N, S] = (0, UserMcpConnectionsHookApi.f)(),
      [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
      [enabledPluginsMap] = useEnabledPluginsMap({}),
      [P, T] = (0, React.useState)("Overview"),
      E = (0, React.useMemo)(() => userPluginSettings?.[plugin.id] || {}, [userPluginSettings, plugin.id]),
      A = async ({
        url,
        authToken
      }) => {
        await new Promise(e => setTimeout(e, 1e3 * Math.random() + 1e3));
        let s = new McpConnectorClientApi.U({
          url,
          authToken
        });
        await s.ping();
      },
      L = (0, React.useMemo)(() => (0, ChatStorageSection1.f)(plugin), [plugin]),
      D = plugin.mcpHttpPlugin ? N.find(t => t.id === plugin.id) : null,
      R = (0, React.useMemo)(() => ["Overview", ...(plugin.isOrgPlugin ? plugin.isServerPlugin ? ["AUTH_TYPE_OAUTH" === plugin.authenticationType ? "Auth" : null] : [plugin.userSettings ? "Settings" : null, "AUTH_TYPE_OAUTH" === plugin.authenticationType ? "Auth" : null] : [plugin.userSettings ? "Settings" : null, "AUTH_TYPE_OAUTH" === plugin.authenticationType ? "Auth" : null, (0, ChatStorageSection1.f)(plugin).find(e => "mcp" === e.implementationType && !e.mcpDetails?.generated) ? "MCP Connector" : null, plugin.mcpHttpPlugin && D?.tools?.length ? "Tools" : null, !plugin.mcpHttpPlugin ? "Functions" : null])].filter(Boolean).map(t => {
        var s, a;
        return {
          id: t,
          label: i18n._(_[t]),
          hasIndicator: "Settings" === t && enabledPluginsMap[plugin.id]?.enabled && (s = plugin.userSettings, a = userPluginSettings?.[plugin.id], !!s && s.some(e => {
            if (e.required && !a?.[e.name]) return true;
          }))
        };
      }), [plugin, D, enabledPluginsMap, userPluginSettings, i18n]),
      M = R.find(e => e.id === P) || R[0];
    return <div className={"flex flex-col h-full min-h-0"}>
        {[<div className={"shrink-0"}>
            {[plugin.mcpHttpPlugin ? <McpConnectorDialogApi.f connectionID={plugin.id} /> : null, <TabBar data-element-id={"plugins-settings-tab"} tabList={R} selectedTab={M} setSelectedTab={e => T(e.id)} indicatorClassname={"absolute top-[20px] end-0.5 bg-red-600 dark:bg-red-400 w-2 h-2 rounded-full"} />]}
          </div>, <div className={"mt-4 flex-1 overflow-y-auto min-h-0 custom-scrollbar"}>
            {["Overview" === P ? <div>
                  {plugin.overviewMarkdown ? <PluginOAuthCredentialsFormSection1.f plugin={plugin} /> : plugin.mcpDetails?.generated ? <p className={"text-sm text-slate-500 dark:text-slate-400 px-4 py-10 text-center"}>
                      {<LinguiReact.O id={"yZ96aI"} />}
                    </p> : <p className={"flex items-center justify-center text-slate-500 dark:text-slate-400 p-4 italic"}>
                      {<LinguiReact.O id={"LQLgsn"} />}
                    </p>}
                </div> : null, "Settings" === P ? <PluginUserSettingsFormApi.f entries={E} onSave={t => {
          setUserPluginSettings(s => ({
            ...s,
            [plugin.id]: t
          }));
        }} userSettings={plugin.userSettings?.map(t => (0, PluginSettingTranslationsApi.f)({
          i18n,
          pluginID: plugin.id,
          setting: t
        }))} /> : null, "Tools" === P && D ? <ReactJsxRuntime.Fragment>
                  {D.tools?.length ? <McpToolsListApi.f tools={D.tools || []} disabledToolNames={D.disabledToolNames || []} onChange={e => {
            S(t => t.map(t => t.id === D.id ? {
              ...t,
              disabledToolNames: e
            } : t));
          }} /> : null}
                </ReactJsxRuntime.Fragment> : null, "Functions" === P ? <div className={"bg-slate-50 dark:bg-white/5 p-4 rounded-xl mt-2"}>
                  {[<div className={"mb-4 text-sm"}>
                      {<LinguiReact.O id={"8fB6mm"} values={{
              0: L.length
            }} />}
                    </div>, L.map(s => <div className={"mt-2 flex items-center justify-start gap-2"} key={s.id}>
                        {[plugin.uuid === ToolboxSection6.f.uuid && k[s.id] ? <div className={"flex h-8 w-8 shrink-0 items-center justify-center"}>
                              {<PluginOAuthCredentialsFormSection2.f name={k[s.id]} />}
                            </div> : <McpConnectorSettingsApi.f type={s.implementationType} />, <div className={"font-medium text-sm"}>{s.name}</div>]}
                      </div>)]}
                </div> : null, "MCP Connector" === P ? <div>
                  {<McpConnectorSettingsSection1.f credentials={{
            connectorURL: E.MCP_CONNECTOR_URL,
            connectorAuthToken: E.MCP_CONNECTOR_AUTH_TOKEN
          }} setCredentials={t => {
            setUserPluginSettings(s => ({
              ...s,
              [plugin.id]: {
                ...(s[plugin.id] || {}),
                MCP_CONNECTOR_URL: t.connectorURL,
                MCP_CONNECTOR_AUTH_TOKEN: t.connectorAuthToken
              }
            }));
          }} connectionTestFunction={A} />}
                </div> : null, "Auth" === P ? <div className={"flex flex-col gap-4"}>
                  {["AUTH_TYPE_OAUTH" !== plugin.authenticationType || plugin.isServerPlugin ? null : <ReactJsxRuntime.Fragment>
                        {[<p className={"text-xs text-slate-500 dark:text-slate-400"}>
                            {<LinguiReact.O id={"18Bc3l"} components={{
                0: <b />
              }} />}
                          </p>, <PluginOAuthCredentialsFormApi.f getCallbackURL={ChatUtilitiesApi.sz} oauthCredentials={{
              clientID: E.PLUGIN_OAUTH_CLIENT_ID,
              clientSecret: E.PLUGIN_OAUTH_CLIENT_SECRET
            }} onUpdated={t => {
              setUserPluginSettings(s => ({
                ...s,
                [plugin.id]: {
                  ...(s[plugin.id] || {}),
                  PLUGIN_OAUTH_CLIENT_ID: t.clientID,
                  PLUGIN_OAUTH_CLIENT_SECRET: t.clientSecret
                }
              }));
            }} />]}
                      </ReactJsxRuntime.Fragment>, <PluginOAuthAuthenticationApi.f plugin={plugin} />]}
                </div> : null]}
          </div>]}
      </div>;
  }
};
var RemarkBreaks = RemarkBreaksImport;
var RemarkGfm = RemarkGfmImport;
var MathRendererApi = MathRendererApiImport;
let O = [RemarkGfm.f, RemarkBreaks.f];
let I = {
  a: ({
    node,
    inline,
    className,
    children,
    ...n
  }) => <a className={className} {...n} target={"_blank"} rel={"noopener noreferrer"}>
        {children}
      </a>
};
PluginDetailsAndSettingsSection2 = {
  f: function ({
    plugin
  }) {
    let a = plugin?.skill?.body;
    return a ? <div className={"prose prose-sm dark:prose-invert max-w-full bg-slate-50 dark:bg-white/5 p-4 rounded-xl"}>
        {<MathRendererApi.f remarkPlugins={O} components={I}>
            {a}
          </MathRendererApi.f>}
      </div> : <p className={"text-sm italic text-slate-500 dark:text-slate-400 p-4 text-center"}>
        {<LinguiReact.O id={"TqX6uB"} />}
      </p>;
  }
};
var SkillInstallationDialogSection4 = SkillInstallationDialogSection4Import;
PluginDetailsAndSettingsSection1 = {
  f: function ({
    plugin
  }) {
    let a = plugin?.skill || {};
    return <section className={"bg-slate-50 dark:bg-white/5 p-4 rounded-xl"}>
        {[<div className={"text-sm prose prose-sm dark:prose-invert max-w-full"}>
            {a.description ? <p className={"whitespace-pre-wrap"}>{a.description}</p> : <p className={"italic text-slate-500 dark:text-slate-400"}>
                {<LinguiReact.O id={"nsi5FV"} />}
              </p>}
          </div>, a.compatibility || a.sourceURL ? <dl className={"mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400"}>
              {[a.compatibility ? <div className={"flex gap-2 sm:col-span-2"}>
                    {[<dt className={"font-semibold"}>
                        {<LinguiReact.O id={"Na6zmY"} />}
                      </dt>, <dd>{a.compatibility}</dd>]}
                  </div> : null, a.sourceURL ? <div className={"flex gap-2 sm:col-span-2 min-w-0"}>
                    {[<dt className={"font-semibold shrink-0"}>
                        {<LinguiReact.O id={"wdxz7K"} />}
                      </dt>, <dd className={"min-w-0 flex-1"}>
                        {<SkillInstallationDialogSection4.f sourceURL={a.sourceURL} />}
                      </dd>]}
                  </div> : null]}
            </dl> : null]}
      </section>;
  }
};
export { PluginDetailsAndSettingsSection1, PluginDetailsAndSettingsSection2, PluginDetailsAndSettingsApi };
