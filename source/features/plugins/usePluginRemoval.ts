import type { Plugin } from "../../shared/types";
import { deleteSkillPluginBlobsForPlugins } from "../chat/generation/ModelResponse.ts";
import {
  useDeletedPluginIDs,
  useEnabledPluginsMap,
  useUserPluginSettings,
} from "./pluginPreferences.ts";
import { useInstalledPlugins } from "./useInstalledPlugins.ts";
import { useUserMcpConnections } from "./useUserMcpConnections.ts";

/** Copy of a map keyed by plugin id or uuid, without the given plugins. */
const omitPlugins =
  (plugins: Plugin[]) =>
  (pluginMap: Record<string, any> = {}) => {
    const remaining = { ...pluginMap };
    plugins
      .flatMap((plugin: Plugin) => [plugin.id, plugin.uuid])
      .filter(Boolean)
      .forEach((pluginKey: any) => {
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

  return async ({ pluginUUIDs, plugins }: { pluginUUIDs: string[]; plugins: Plugin[] }) => {
    await deleteSkillPluginBlobsForPlugins({ plugins });
    setUserMcpConnections((connections: any) =>
      connections.filter((connection: any) => !pluginUUIDs.includes(connection.id)),
    );
    setInstalledPlugins((installedPlugins: Plugin[]) =>
      installedPlugins.filter((plugin: Plugin) => !pluginUUIDs.includes(plugin.uuid)),
    );
    if (plugins.length > 0) {
      setUserPluginSettings(omitPlugins(plugins));
      setEnabledPluginsMap(omitPlugins(plugins));
    }
    setDeletedPluginIDs((deletedPluginIDs: any[] = []) => [...deletedPluginIDs, ...pluginUUIDs]);
  };
}
