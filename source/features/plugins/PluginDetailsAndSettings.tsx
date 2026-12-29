import { Text } from "../../shared/ui/Text.tsx";
import { PluginSettingsTabs } from "./PluginSettingsTabs.tsx";

import { useLingui, Trans } from "@lingui/react";

import { useUserMcpConnections } from "./useUserMcpConnections.ts";
import { useMemo, useState } from "react";
import { getPluginFunctions } from "../../services/storage/ChatStorage.ts";
import { McpConnectorClient } from "./McpConnectorClient.ts";

import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import { MathRenderer } from "../../shared/ui/MathRenderer.tsx";
import { SkillsSourceLink } from "../agents/SkillsSourceLink.tsx";

import { Row } from "../../shared/ui/Row.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { DetailsEmptyNote } from "../../shared/ui/text/DetailsEmptyNote.tsx";

import { SkillFacts, SkillInstructions, SourceRow } from "./PluginDetailsAndSettingsElements.tsx";
import { useEnabledPluginsMap, useUserPluginSettings } from "./pluginPreferences.ts";
import type { Plugin, PluginSettingDefinition, Skill } from "../../shared/types";
import type { ComponentProps, ReactNode } from "react";

const TAB_LABELS: Record<string, any> = {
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

export function PluginSkillOverview({ plugin }: { plugin: Plugin }) {
  const skill: Partial<Skill> = plugin?.skill || {};
  return (
    <Box as="section" fill="mist" padding="4" rounded="xl">
      <Box prose="small" textSize="sm" maxWidth="full">
        {skill.description ? (
          <Text as="p" wrapText="keepLoose">
            {skill.description}
          </Text>
        ) : (
          <Paragraph italic tone="soft">
            <Trans id="nsi5FV" /* No description provided. */ />
          </Paragraph>
        )}
      </Box>
      {skill.compatibility || skill.sourceURL ? (
        <SkillFacts>
          {skill.compatibility ? (
            <Row gap="2" spanColsSm="2" align="none">
              <Box as="dt" weight="semibold">
                <Trans id="Na6zmY" /* Compatibility */ />
              </Box>
              <dd>{skill.compatibility}</dd>
            </Row>
          ) : null}
          {skill.sourceURL ? (
            <SourceRow>
              <Box as="dt" noShrink weight="semibold">
                <Trans id="wdxz7K" /* Source */ />
              </Box>
              <Box as="dd" grow minZero>
                <SkillsSourceLink sourceURL={skill.sourceURL} />
              </Box>
            </SourceRow>
          ) : null}
        </SkillFacts>
      ) : null}
    </Box>
  );
}
