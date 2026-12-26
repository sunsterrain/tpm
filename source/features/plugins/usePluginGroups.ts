import type { Plugin } from "../../shared/types";
import { useMemo } from "react";
import { PLUGIN_TYPE_SKILL } from "../agents/skills.ts";
import { filterByTitleOrDescription } from "../../shared/utils/text.ts";

const getCreatedTime = (plugin: Plugin) =>
  plugin.createdAt ? new Date(plugin.createdAt).getTime() : 0;

/** Plugins matching the search (built-in ones first, then newest first), also split by kind. */
export function usePluginGroups(allPlugins: Plugin[], searchText: string) {
  const filteredPlugins = useMemo(
    () =>
      filterByTitleOrDescription(allPlugins, searchText).sort((left, right) => {
        const internalFirst = Number(!!right.internalPlugin) - Number(!!left.internalPlugin);
        if (internalFirst) return internalFirst;
        return getCreatedTime(right) - getCreatedTime(left);
      }),
    [allPlugins, searchText],
  );
  const providerPlugins = useMemo(
    () => filteredPlugins.filter((plugin) => plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL"),
    [filteredPlugins],
  );
  const mcpPlugins = useMemo(
    () =>
      filteredPlugins.filter(
        (plugin) =>
          plugin.pluginType === "PLUGIN_TYPE_MCP" || plugin.pluginType === "PLUGIN_TYPE_MCP_HTTP",
      ),
    [filteredPlugins],
  );
  const skillPlugins = useMemo(
    () => filteredPlugins.filter((plugin) => plugin.pluginType === PLUGIN_TYPE_SKILL),
    [filteredPlugins],
  );
  const otherPlugins = useMemo(
    () =>
      filteredPlugins.filter(
        (plugin) =>
          plugin.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL" &&
          plugin.pluginType !== "PLUGIN_TYPE_MCP" &&
          plugin.pluginType !== "PLUGIN_TYPE_MCP_HTTP" &&
          plugin.pluginType !== PLUGIN_TYPE_SKILL,
      ),
    [filteredPlugins],
  );
  return { filteredPlugins, providerPlugins, mcpPlugins, skillPlugins, otherPlugins };
}
