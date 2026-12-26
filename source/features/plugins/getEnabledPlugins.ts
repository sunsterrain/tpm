import type { Plugin } from "../../shared/types";
export const getEnabledPlugins = ({
  allPlugins,
  enabledPluginsMap,
}: {
  allPlugins: Plugin[];
  enabledPluginsMap: any;
}) => allPlugins.filter((plugin: Plugin) => enabledPluginsMap[plugin.id]?.enabled);
