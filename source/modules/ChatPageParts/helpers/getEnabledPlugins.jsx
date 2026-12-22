export const getEnabledPlugins = ({ allPlugins, enabledPluginsMap }) =>
  allPlugins.filter((allPlugin) => enabledPluginsMap[allPlugin.id]?.enabled);
