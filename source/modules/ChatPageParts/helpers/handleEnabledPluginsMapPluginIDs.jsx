export const handleEnabledPluginsMapPluginIDs = ({
  enabledPluginsMap,
  pluginIDs,
}) => ({
  ...Object.fromEntries(
    Object.keys(enabledPluginsMap).map((pluginKey) => [
      pluginKey,
      {
        enabled: false,
      },
    ]),
  ),
  ...Object.fromEntries(
    pluginIDs.map((pluginID) => [
      pluginID,
      {
        enabled: true,
      },
    ]),
  ),
});
