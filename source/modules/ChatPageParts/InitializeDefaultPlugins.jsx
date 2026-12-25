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
  const [installedPlugins, setInstalledPlugins, arePluginsLoaded] =
    useInstalledPlugins(null);
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings2(
    {},
  );
  const { managed } = useChatRuntimeContext().serverHostConfig;
  useEffect(() => {
    if (!managed && arePluginsLoaded && installedPlugins !== null) {
      try {
        setEnabledPluginsMap((previousEnabledPluginsMap = {}) => {
          const addedSettings = {};
          const found = getProviderTools().find(
            (providerTool) =>
              providerTool.providerToolID === "PROVIDER_WEB_SEARCH",
          );
          if (found && previousEnabledPluginsMap[found.id] === undefined) {
            addedSettings[found.id] = {
              enabled: true,
            };
          }
          if (
            TOOLBOX_PLUGIN.turnedOnByDefault &&
            previousEnabledPluginsMap[TOOLBOX_PLUGIN.id] === undefined
          ) {
            addedSettings[TOOLBOX_PLUGIN.id] = {
              enabled: true,
            };
          }
          return Object.keys(addedSettings).length
            ? {
                ...previousEnabledPluginsMap,
                ...addedSettings,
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
              list.findIndex((plugin) => plugin.uuid === item.uuid) === index,
          ),
        );
        setPluginsFilled(true);
      } catch (error) {
        console.error(error);
      }
    }
  }, [installedPlugins, arePluginsLoaded, userPluginSettings]);
  return null;
}
