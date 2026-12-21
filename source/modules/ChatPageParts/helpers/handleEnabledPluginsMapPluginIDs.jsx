export let handleEnabledPluginsMapPluginIDs = ({
  enabledPluginsMap,
  pluginIDs,
}) => ({
  ...Object.fromEntries(
    Object.keys(enabledPluginsMap).map((item) => [
      item,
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
