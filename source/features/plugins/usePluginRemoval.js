import { deleteSkillPluginBlobsForPlugins } from "../chat/generation/ModelResponse.js";
import {
  useDeletedPluginIDs,
  useEnabledPluginsMap,
  useUserPluginSettings,
} from "./pluginPreferences.js";
import { useInstalledPlugins } from "./useInstalledPlugins.js";
import { useUserMcpConnections } from "./useUserMcpConnections.js";

/** Copy of a map keyed by plugin id or uuid, without the given plugins. */
const omitPlugins =
  (plugins) =>
  (pluginMap = {}) => {
    const remaining = { ...pluginMap };
    plugins
      .flatMap((plugin) => [plugin.id, plugin.uuid])
      .filter(Boolean)
      .forEach((pluginKey) => {
        delete remaining[pluginKey];
      });
    return remaining;
  };

/** Returns a function that removes plugins with their files, connections, settings and switches. */
export function usePluginRemoval() {
  const [, setUserMcpConnections] = useUserMcpConnections();
  const [, setInstalledPlugins] = useInstalledPlugins(null);
  const [, setEnabledPluginsMap] = useEnabledPluginsMap({});
  const [, setDeletedPluginIDs] = useDeletedPluginIDs([]);
  const [, setUserPluginSettings] = useUserPluginSettings({});

  return async ({ pluginUUIDs, plugins }) => {
    await deleteSkillPluginBlobsForPlugins({ plugins });
    setUserMcpConnections((connections) =>
      connections.filter((connection) => !pluginUUIDs.includes(connection.id)),
    );
    setInstalledPlugins((installedPlugins) =>
      installedPlugins.filter((plugin) => !pluginUUIDs.includes(plugin.uuid)),
    );
    if (plugins.length > 0) {
      setUserPluginSettings(omitPlugins(plugins));
      setEnabledPluginsMap(omitPlugins(plugins));
    }
    setDeletedPluginIDs((deletedPluginIDs = []) => [...deletedPluginIDs, ...pluginUUIDs]);
  };
}
