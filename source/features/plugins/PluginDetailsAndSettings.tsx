import { PluginSettingsTabs } from "./PluginSettingsTabs.tsx";

import { useLingui, Trans } from "@lingui/react";

import { useUserMcpConnections } from "./useUserMcpConnections.ts";
import { useMemo, useState, type ComponentProps, type ReactNode } from "react";
import { getPluginFunctions } from "../../services/storage/ChatStorage.ts";
import { McpConnectorClient } from "./McpConnectorClient.ts";

import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import { MathRenderer } from "../../shared/ui/MathRenderer.tsx";
import { SkillsSourceLink } from "../agents/SkillsSourceLink.tsx";

import { DetailsEmptyNote } from "../../shared/ui/text/DetailsEmptyNote.tsx";

import { useEnabledPluginsMap, useUserPluginSettings } from "./pluginPreferences.ts";
import type { Plugin, PluginSettingDefinition, Skill } from "../../shared/types";

const TAB_LABELS: Record<string, any> = {
  Overview: {
    id: "Overview",
  },
  Settings: {
    id: "Settings",
  },
  Auth: {
    id: "Auth",
  },
  "MCP Connector": {
    id: "MCP Connector",
  },
  Tools: {
    id: "Tools",
  },
  Functions: {
    id: "Functions",
  },
};

export function PluginDetailsAndSettings({ plugin }: { plugin: Plugin }) {
  const { i18n } = useLingui();
  const [userMcpConnections, setUserMcpConnections] = useUserMcpConnections();
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({});
  const [enabledPluginsMap] = useEnabledPluginsMap({});
  const [selectedTabID, setSelectedTabID] = useState("Overview");
  const pluginSettings = useMemo(
    () => userPluginSettings?.[plugin.id] || {},
    [userPluginSettings, plugin.id],
  );
  const connectionTestFunction = async ({ url, authToken }: { url?: any; authToken?: any }) => {
    await new Promise((resolve) => setTimeout(resolve, 1000 * Math.random() + 1000));
    const mcpConnectorClient = new McpConnectorClient({
      url,
      authToken,
    });
    await mcpConnectorClient.ping();
  };
  const pluginFunctions = useMemo(() => getPluginFunctions(plugin), [plugin]);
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
              plugin.mcpHttpPlugin && userMcpConnection?.tools?.length ? "Tools" : null,
              !plugin.mcpHttpPlugin ? "Functions" : null,
            ]),
      ]
        .filter(Boolean)
        .map((item) => {
          return {
            id: item,
            label: i18n._(TAB_LABELS[item!]),
            hasIndicator:
              item === "Settings" &&
              enabledPluginsMap[plugin.id]?.enabled &&
              !!plugin.userSettings &&
              (plugin.userSettings as PluginSettingDefinition[]).some((userSetting) => {
                if (userSetting.required && !userPluginSettings?.[plugin.id]?.[userSetting.name])
                  return true;
              }),
          };
        }),
    [plugin, userMcpConnection, enabledPluginsMap, userPluginSettings, i18n],
  );
  const selectedTab = tabList.find((tab) => tab.id === selectedTabID) || tabList[0];
  return (
    <PluginSettingsTabs
      plugin={plugin}
      tabList={tabList}
      selectedTab={selectedTab}
      setSelectedTabID={setSelectedTabID}
      selectedTabID={selectedTabID}
      pluginSettings={pluginSettings}
      setUserPluginSettings={setUserPluginSettings}
      userMcpConnection={userMcpConnection}
      setUserMcpConnections={setUserMcpConnections}
      pluginFunctions={pluginFunctions}
      connectionTestFunction={connectionTestFunction}
    />
  );
}

const remarkPlugins = [RemarkGfmRemarkGfm, RemarkBreaksRemarkBreaks];
type LocalInput = Omit<ComponentProps<"a">, "node" | "inline" | "className" | "children"> & {
  node: any;
  inline: boolean | null | undefined;
  className: string;
  children: ReactNode;
};

const components = {
  a: ({ node, inline, className, children, ...rest }: LocalInput) => (
    <a className={className} {...rest} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
};

export function PluginSkillInstructions({ plugin }: { plugin: Plugin }) {
  const body = plugin?.skill?.body;
  return body ? (
    <div className="prose prose-sm dark:prose-invert bg-slate-50 dark:bg-white/5 p-4 rounded-xl max-w-full">
      <MathRenderer remarkPlugins={remarkPlugins} components={components}>
        {body}
      </MathRenderer>
    </div>
  ) : (
    <DetailsEmptyNote>
      <Trans id="This skill has no instructions." />
    </DetailsEmptyNote>
  );
}

export function PluginSkillOverview({ plugin }: { plugin: Plugin }) {
  const skill: Partial<Skill> = plugin?.skill || {};
  return (
    <section className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
      <div className="prose prose-sm dark:prose-invert text-sm max-w-full">
        {skill.description ? (
          <p className="whitespace-pre-wrap">{skill.description}</p>
        ) : (
          <p className="italic text-slate-500 dark:text-slate-400">
            <Trans id="No description provided." />
          </p>
        )}
      </div>
      {skill.compatibility || skill.sourceURL ? (
        <SkillFacts>
          {skill.compatibility ? (
            <div className="flex gap-2 sm:col-span-2">
              <dt className="font-semibold">
                <Trans id="Compatibility" />
              </dt>
              <dd>{skill.compatibility}</dd>
            </div>
          ) : null}
          {skill.sourceURL ? (
            <div className="flex gap-2 sm:col-span-2 min-w-0">
              <dt className="shrink-0 font-semibold">
                <Trans id="Source" />
              </dt>
              <dd className="flex-1 min-w-0">
                <SkillsSourceLink sourceURL={skill.sourceURL} />
              </dd>
            </div>
          ) : null}
        </SkillFacts>
      ) : null}
    </section>
  );
}

function SkillFacts(props: ComponentProps<"dl">) {
  return (
    <dl
      className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}
