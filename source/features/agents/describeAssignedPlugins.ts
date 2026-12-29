import type { Agent, Plugin } from "../../shared/types";
import { i18n } from "@lingui/core";

/** Lists the plugins assigned to an agent, and whether each can be used with the chosen models. */
export function describeAssignedPlugins({
  character,
  installedPlugins,
  responseModels,
  checkPluginsAvailable,
}: {
  character: Agent;
  installedPlugins: Plugin[];
  responseModels: any[];
  checkPluginsAvailable: boolean;
}) {
  if (!character.isEnforceAssignedPlugins) return [];
  return Object.values(character.assignedPlugins || {})
    .filter(Boolean)
    .filter((item) => item.id || item.uuid)
    .sort((left, right) => (left.id || left.uuid).localeCompare(right.id || right.uuid))
    .map((assignedPlugin) => {
      const matchingInstalledPlugin = installedPlugins.find((installedPlugin: Plugin) =>
        assignedPlugin.uuid
          ? installedPlugin.uuid === assignedPlugin.uuid
          : installedPlugin.id === assignedPlugin.id,
      );
      const isProviderToolPlugin =
        matchingInstalledPlugin?.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL";
      const unsupportedModelNames = matchingInstalledPlugin
        ? responseModels
            .filter((responseModel) => {
              const isProviderTool = (responseModel.providerTools || []).includes(
                matchingInstalledPlugin.providerToolID,
              );
              return !responseModel.pluginSupported || (isProviderToolPlugin && !isProviderTool);
            })
            .map((responseModel) => responseModel.title || responseModel.id)
            .join(", ")
        : "";
      const available =
        checkPluginsAvailable === false || !!(matchingInstalledPlugin && !unsupportedModelNames);
      return {
        assignedPlugin,
        unsupportedModelNames,
        available,
        label:
          matchingInstalledPlugin?.title ||
          assignedPlugin.title ||
          i18n._({
            id: "5mmL3y" /* Unknown plugin */,
          }),
        key: assignedPlugin.uuid || assignedPlugin.id,
      };
    });
}
