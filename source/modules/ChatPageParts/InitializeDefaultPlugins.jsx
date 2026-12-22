import {
  useEnabledPluginsMap3,
  usePluginsFilled,
  useUserPluginSettings2,
} from "../ChatPage.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { getProviderTools } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useInstalledPlugins } from "../plugins/InstalledPluginsHook.jsx";
import * as React from "react";
import { TOOLBOX_PLUGIN } from "../Toolbox.jsx";
export function InitializeDefaultPlugins() {
  let [enabledPluginsMap3, setEnabledPluginsMap3] = useEnabledPluginsMap3({}),
    [pluginsFilled, setPluginsFilled] = usePluginsFilled(false),
    [value, callback, value2] = useInstalledPlugins(null),
    [userPluginSettings2, setUserPluginSettings2] = useUserPluginSettings2({}),
    { managed } = useChatRuntimeContext().serverHostConfig;
  React.useEffect(() => {
    if (!managed && value2 && value !== null)
      try {
        setEnabledPluginsMap3((previousEnabledPluginsMap3 = {}) => {
          let record = {},
            found = getProviderTools().find(
              (item) => item.providerToolID === "PROVIDER_WEB_SEARCH",
            );
          return (found &&
            previousEnabledPluginsMap3[found.id] === undefined &&
            (record[found.id] = {
              enabled: true,
            }),
          TOOLBOX_PLUGIN.turnedOnByDefault &&
            previousEnabledPluginsMap3[TOOLBOX_PLUGIN.id] === undefined &&
            (record[TOOLBOX_PLUGIN.id] = {
              enabled: true,
            }),
          Object.keys(record).length)
            ? {
                ...previousEnabledPluginsMap3,
                ...record,
              }
            : previousEnabledPluginsMap3;
        });
        if (pluginsFilled) return;
        let keys = Object.keys(userPluginSettings2 || {}),
          filtered = BuiltInPluginCatalog.filter(
            (item) => item.preInstalled || keys.includes(item.id),
          );
        callback((items) =>
          [...filtered, ...items].filter(
            (item, index, list) =>
              list.findIndex((item2) => item2.uuid === item.uuid) === index,
          ),
        );
        setPluginsFilled(true);
      } catch (error) {
        console.error(error);
      }
  }, [value, value2, userPluginSettings2]);
  return null;
}
