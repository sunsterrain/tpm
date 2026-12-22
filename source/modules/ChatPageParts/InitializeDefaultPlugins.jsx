import {
  useEnabledPluginsMap3,
  usePluginsFilled,
  useUserPluginSettings2,
} from "../ChatPage.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { getProviderTools } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useInstalledPlugins } from "../plugins/InstalledPluginsHook.jsx";
import { useEffect } from "react";
import { TOOLBOX_PLUGIN } from "../Toolbox.jsx";
export function InitializeDefaultPlugins() {
  const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap3({});
  const [pluginsFilled, setPluginsFilled] = usePluginsFilled(false);
  const [installedPlugins, setInstalledPlugins, value2] =
    useInstalledPlugins(null);
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings2(
    {},
  );
  const { managed } = useChatRuntimeContext().serverHostConfig;
  useEffect(() => {
    if (!managed && value2 && installedPlugins !== null) {
      try {
        setEnabledPluginsMap((previousEnabledPluginsMap = {}) => {
          const record = {};
          const found = getProviderTools().find(
            (providerTool) =>
              providerTool.providerToolID === "PROVIDER_WEB_SEARCH",
          );
          if (found && previousEnabledPluginsMap[found.id] === undefined) {
            record[found.id] = {
              enabled: true,
            };
          }
          if (
            TOOLBOX_PLUGIN.turnedOnByDefault &&
            previousEnabledPluginsMap[TOOLBOX_PLUGIN.id] === undefined
          ) {
            record[TOOLBOX_PLUGIN.id] = {
              enabled: true,
            };
          }
          return Object.keys(record).length
            ? {
                ...previousEnabledPluginsMap,
                ...record,
              }
            : previousEnabledPluginsMap;
        });
        if (pluginsFilled) return;
        const keys = Object.keys(userPluginSettings || {});
        const filtered = BuiltInPluginCatalog.filter(
          (item) => item.preInstalled || keys.includes(item.id),
        );
        setInstalledPlugins((previousInstalledPlugins) =>
          [...filtered, ...previousInstalledPlugins].filter(
            (item, index, list) =>
              list.findIndex((item2) => item2.uuid === item.uuid) === index,
          ),
        );
        setPluginsFilled(true);
      } catch (error) {
        console.error(error);
      }
    }
  }, [installedPlugins, value2, userPluginSettings]);
  return null;
}
