export const getPresetPlugins = ({ preset, allPlugins }) =>
  allPlugins.filter((plugin) => preset.pluginUUIDs.includes(plugin.uuid));
