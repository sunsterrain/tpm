import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
/** Loads the plugins switched on for this chat. Reports an error and returns null when one is disabled or missing. */
export async function loadRequestedPlugins(
  generator: ModelResponseGenerator,
  pluginUUIDs: string[],
) {
  const requestedPlugins = await Promise.all(
    pluginUUIDs.map(async (pluginUUID: string) => await generator.getPluginByUUID!(pluginUUID)),
  );
  const existingRequestedPlugins = requestedPlugins.filter(
    (requestedPlugin) => requestedPlugin?.disabled,
  );
  if (existingRequestedPlugins.length) {
    generator._sendEvent("error", {
      code: "plugin_disabled",
      message:
        "Some plugins are disabled by your admin and cannot be used. Please reload the page and try again. Affected plugins: " +
        existingRequestedPlugins.map((item) => item!.title).join(","),
    });
    return null;
  }
  if (requestedPlugins.some((requestedPlugin) => !requestedPlugin)) {
    const matchingPluginUUIDs = pluginUUIDs.filter(
      (pluginUUID: string) =>
        !requestedPlugins
          .filter(Boolean)
          .find((requestedPlugin) => requestedPlugin!.uuid === pluginUUID),
    );
    generator._sendEvent("error", {
      code: "plugin_not_found",
      message: `Some plugins are enabled but could not be found (${matchingPluginUUIDs.join(",")}). This could be because of your data hasn't been synced to the server yet. Please try to manually sync all of your data and try again.`,
    });
    return null;
  }
  return requestedPlugins;
}
