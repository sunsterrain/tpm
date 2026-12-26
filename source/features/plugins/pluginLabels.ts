import { imagePluginLabels } from "./imagePluginLabels.ts";
import { searchAndToolPluginLabels } from "./searchAndToolPluginLabels.ts";
import { serverPluginLabels } from "./serverPluginLabels.ts";

export const pluginLabels: Record<string, any> = {
  ...imagePluginLabels,
  ...searchAndToolPluginLabels,
  ...serverPluginLabels,
};
