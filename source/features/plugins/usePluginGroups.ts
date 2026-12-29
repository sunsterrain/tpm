import type { Plugin } from "../../shared/types";
import { useMemo } from "react";
import { PLUGIN_TYPE_SKILL } from "../agents/skills.ts";
import { filterByTitleOrDescription } from "../../shared/utils/text.ts";

const getCreatedTime = (plugin: Plugin) =>
  plugin.createdAt ? new Date(plugin.createdAt).getTime() : 0;

const PROVIDER_TOOL_TYPE = "PLUGIN_TYPE_PROVIDER_TOOL";
const MCP_TYPES = ["PLUGIN_TYPE_MCP", "PLUGIN_TYPE_MCP_HTTP"];
const SPECIAL_TYPES = [PROVIDER_TOOL_TYPE, PLUGIN_TYPE_SKILL, ...MCP_TYPES];

/** The plugins split into provider tools, MCP servers, skills and the rest. */
export const usePluginsByKind = (plugins: Plugin[]) =>
  useMemo(() => {
    const pickTypes = (types: string[]) =>
      plugins.filter((plugin) => types.includes(plugin.pluginType!));
    return {
      providerPlugins: pickTypes([PROVIDER_TOOL_TYPE]),
      mcpPlugins: pickTypes(MCP_TYPES),
      skillPlugins: pickTypes([PLUGIN_TYPE_SKILL]),
      otherPlugins: plugins.filter((plugin) => !SPECIAL_TYPES.includes(plugin.pluginType!)),
    };
  }, [plugins]);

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
  return { filteredPlugins, ...usePluginsByKind(filteredPlugins) };
}
