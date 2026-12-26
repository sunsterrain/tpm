import type { Plugin } from "../../shared/types";
export const getPresetPlugins = ({ preset, allPlugins }: { preset: any; allPlugins: Plugin[] }) =>
  allPlugins.filter((plugin: Plugin) => preset.pluginUUIDs.includes(plugin.uuid));
