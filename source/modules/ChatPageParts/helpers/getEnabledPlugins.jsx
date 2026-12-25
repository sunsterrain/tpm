export const getEnabledPlugins = ({ allPlugins, enabledPluginsMap }) =>
  allPlugins.filter((plugin) => enabledPluginsMap[plugin.id]?.enabled);
