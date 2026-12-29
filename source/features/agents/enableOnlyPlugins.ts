export const enableOnlyPlugins = ({
  enabledPluginsMap,
  pluginIDs,
}: {
  enabledPluginsMap: Record<string, { enabled: boolean }>;
  pluginIDs: string[];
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
