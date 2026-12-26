import type { Plugin } from "../../../shared/types";
/** Turn on the plugins the team switched on by default, unless the user already chose for a plugin. */
export function turnOnDefaultPlugins({
  serverHostConfig,
  setActivatePlugins,
  setEnabledPluginsMap,
}: {
  serverHostConfig: any;
  setActivatePlugins: (value: any) => void;
  setEnabledPluginsMap: (value: any) => void;
}) {
  if (serverHostConfig?.plugins?.some((plugin: Plugin) => plugin.turnedOnByDefault)) {
    setActivatePlugins(true);
    setEnabledPluginsMap((previousEnabledPluginsMap: Record<string, any> = {}) => ({
      ...previousEnabledPluginsMap,
      ...Object.fromEntries(
        serverHostConfig.plugins
          .filter((plugin: Plugin) => {
            const hasNoSavedState = previousEnabledPluginsMap[plugin.id] === undefined;
            return plugin.turnedOnByDefault && hasNoSavedState;
          })
          .map((plugin: Plugin) => [
            plugin.id,
            {
              enabled: true,
            },
          ]),
      ),
    }));
  }
}
