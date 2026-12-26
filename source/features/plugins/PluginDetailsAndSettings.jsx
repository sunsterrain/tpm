import { PluginSettingsTabs } from "./PluginSettingsTabs.jsx";

import { useLingui, Trans } from "@lingui/react";

import { useUserMcpConnections } from "./useUserMcpConnections.ts";
import { useMemo, useState } from "react";
import { getPluginFunctions } from "../../services/storage/ChatStorage.ts";
import { McpConnectorClient } from "./McpConnectorClient.ts";

import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import { MathRenderer } from "../../shared/ui/MathRenderer.jsx";
import { SkillsSourceLink } from "../agents/SkillsSourceLink.jsx";

import { Row } from "../../shared/ui/Row.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { DetailsEmptyNote } from "../../shared/ui/text/DetailsEmptyNote.jsx";

import { SkillFacts, SkillInstructions, SourceRow } from "./PluginDetailsAndSettingsElements.jsx";
import { useEnabledPluginsMap, useUserPluginSettings } from "./pluginPreferences.ts";

const TAB_LABELS = {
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

export function PluginDetailsAndSettings({ plugin }) {
  const { i18n } = useLingui();
  const [userMcpConnections, setUserMcpConnections] = useUserMcpConnections();
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({});
  const [enabledPluginsMap] = useEnabledPluginsMap({});
  const [selectedTabID, setSelectedTabID] = useState("Overview");
  const pluginSettings = useMemo(
    () => userPluginSettings?.[plugin.id] || {},
    [userPluginSettings, plugin.id],
  );
  const connectionTestFunction = async ({ url, authToken }) => {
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
            label: i18n._(TAB_LABELS[item]),
            hasIndicator:
              item === "Settings" &&
              enabledPluginsMap[plugin.id]?.enabled &&
              !!plugin.userSettings &&
              plugin.userSettings.some((userSetting) => {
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
const components = {
  a: ({ node, inline, className, children, ...rest }) => (
    <a className={className} {...rest} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
};

export function PluginSkillInstructions({ plugin }) {
  const body = plugin?.skill?.body;
  return body ? (
    <SkillInstructions>
      <MathRenderer remarkPlugins={remarkPlugins} components={components}>
        {body}
      </MathRenderer>
    </SkillInstructions>
  ) : (
    <DetailsEmptyNote>
      <Trans id="TqX6uB" /* This skill has no instructions. */ />
    </DetailsEmptyNote>
  );
}

export function PluginSkillOverview({ plugin }) {
  const skill = plugin?.skill || {};
  return (
    <section className="bg-slate-50 dark:bg-white/5 p-4 rounded-xl">
      <Box prose="small" textSize="sm" maxWidth="full">
        {skill.description ? (
          <p className="whitespace-pre-wrap">{skill.description}</p>
        ) : (
          <Paragraph italic tone="soft">
            <Trans id="nsi5FV" /* No description provided. */ />
          </Paragraph>
        )}
      </Box>
      {skill.compatibility || skill.sourceURL ? (
        <SkillFacts>
          {skill.compatibility ? (
            <Row gap="2" className="sm:col-span-2" align="none">
              <dt className="font-semibold">
                <Trans id="Na6zmY" /* Compatibility */ />
              </dt>
              <dd>{skill.compatibility}</dd>
            </Row>
          ) : null}
          {skill.sourceURL ? (
            <SourceRow>
              <dt className="font-semibold shrink-0">
                <Trans id="wdxz7K" /* Source */ />
              </dt>
              <dd className="min-w-0 flex-1">
                <SkillsSourceLink sourceURL={skill.sourceURL} />
              </dd>
            </SourceRow>
          ) : null}
        </SkillFacts>
      ) : null}
    </section>
  );
}
