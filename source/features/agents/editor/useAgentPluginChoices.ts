import type { Plugin } from "../../../shared/types";
import { useMemo } from "react";
import { isSkillPlugin } from "../skills.ts";

/** The plugins this agent can use, split by type. */
export function useAgentPluginChoices({
  allPlugins,
  assignedPlugins,
}: {
  allPlugins: Plugin[];
  assignedPlugins: any;
}) {
  const assignedPluginList = useMemo(() => {
    const pluginUUIDs = new Set(
      (allPlugins || []).map((plugin: Plugin) => plugin.uuid).filter(Boolean),
    );
    const idSet = new Set((allPlugins || []).map((plugin: Plugin) => plugin.id).filter(Boolean));
    return Object.values(assignedPlugins || {}).filter(
      (assignedPlugin: any) =>
        !!assignedPlugin &&
        (assignedPlugin.uuid
          ? !pluginUUIDs.has(assignedPlugin.uuid)
          : !idSet.has(assignedPlugin.id)),
    );
  }, [assignedPlugins, allPlugins]);
  const pluginChoices = useMemo(() => {
    const pluginList = allPlugins || [];
    return {
      modelTools: pluginList.filter((item: any) => item.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL"),
      mcp: pluginList.filter(
        (item: any) =>
          item.pluginType === "PLUGIN_TYPE_MCP" || item.pluginType === "PLUGIN_TYPE_MCP_HTTP",
      ),
      skills: pluginList.filter((item: any) => isSkillPlugin(item)),
      plugins: pluginList
        .filter(
          (item: any) =>
            item.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL" &&
            item.pluginType !== "PLUGIN_TYPE_MCP" &&
            item.pluginType !== "PLUGIN_TYPE_MCP_HTTP" &&
            !isSkillPlugin(item),
        )
        .sort(
          (left: any, right: any) => Number(!!right.internalPlugin) - Number(!!left.internalPlugin),
        ),
    };
  }, [allPlugins]);
  return { assignedPluginList, pluginChoices };
}
