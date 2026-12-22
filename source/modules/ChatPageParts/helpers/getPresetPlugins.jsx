export const getPresetPlugins = ({ preset, allPlugins }) =>
  allPlugins.filter((allPlugin) => preset.pluginUUIDs.includes(allPlugin.uuid));
