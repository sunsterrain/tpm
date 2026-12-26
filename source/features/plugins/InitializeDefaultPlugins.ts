import {
  usePluginsFilled,
  useEnabledPluginsMap,
  useUserPluginSettings,
} from "./pluginPreferences.ts";
import BuiltInPluginCatalog from "./catalog/BuiltInPluginCatalog.ts";
import { getProviderTools } from "../providers/providerTools.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useInstalledPlugins } from "./useInstalledPlugins.ts";
import { useEffect } from "react";
import { TOOLBOX_PLUGIN } from "./Toolbox.ts";

export function InitializeDefaultPlugins() {
  const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({});
  const [pluginsFilled, setPluginsFilled] = usePluginsFilled(false);
  const [installedPlugins, setInstalledPlugins, arePluginsLoaded] = useInstalledPlugins(null);
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({});
  const { managed } = useChatRuntimeContext().serverHostConfig;
  useEffect(() => {
    if (!managed && arePluginsLoaded && installedPlugins !== null) {
      try {
        setEnabledPluginsMap((previousEnabledPluginsMap: Record<string, any> = {}) => {
          const addedSettings: Record<string, any> = {};
          const matchingProviderTool = getProviderTools().find(
            (providerTool) => providerTool.providerToolID === "PROVIDER_WEB_SEARCH",
          );
          if (
            matchingProviderTool &&
            previousEnabledPluginsMap[matchingProviderTool.id] === undefined
          ) {
            addedSettings[matchingProviderTool.id] = {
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
        const defaultPlugins = BuiltInPluginCatalog.filter(
          (item) => item.preInstalled || keys.includes(item.id),
        );
        setInstalledPlugins((previousInstalledPlugins: any) =>
          [...defaultPlugins, ...previousInstalledPlugins].filter(
            (item, index, list) => list.findIndex((plugin) => plugin.uuid === item.uuid) === index,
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
