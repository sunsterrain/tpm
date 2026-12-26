/** Turn on the plugins the team switched on by default, unless the user already chose for a plugin. */
export function turnOnDefaultPlugins({
  serverHostConfig,
  setActivatePlugins,
  setEnabledPluginsMap,
}) {
  if (serverHostConfig?.plugins?.some((plugin) => plugin.turnedOnByDefault)) {
    setActivatePlugins(true);
    setEnabledPluginsMap((previousEnabledPluginsMap = {}) => ({
      ...previousEnabledPluginsMap,
      ...Object.fromEntries(
        serverHostConfig.plugins
          .filter((plugin) => {
            const hasNoSavedState = previousEnabledPluginsMap[plugin.id] === undefined;
            return plugin.turnedOnByDefault && hasNoSavedState;
          })
          .map((plugin) => [
            plugin.id,
            {
              enabled: true,
            },
          ]),
      ),
    }));
  }
}
