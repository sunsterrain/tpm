export const enableOnlyPlugins = ({
  enabledPluginsMap,
  pluginIDs,
}: {
  enabledPluginsMap: any;
  pluginIDs: any;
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
    pluginIDs.map((pluginID: string) => [
      pluginID,
      {
        enabled: true,
      },
    ]),
  ),
});
