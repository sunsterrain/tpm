import type { Plugin } from "../../shared/types";
export const getEnabledPlugins = ({
  allPlugins,
  enabledPluginsMap,
}: {
  allPlugins: Plugin[];
  enabledPluginsMap: Record<string, { enabled: boolean }>;
}) => allPlugins.filter((plugin: Plugin) => enabledPluginsMap[plugin.id]?.enabled);
