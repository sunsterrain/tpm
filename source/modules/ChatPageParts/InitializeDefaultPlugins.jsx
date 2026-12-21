import {
  useEnabledPluginsMap3,
  usePluginsFilled,
  useUserPluginSettings2,
  ToolboxSection6,
} from "../ChatPage.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { getProviderTools } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { InstalledPluginsHook } from "../plugins/InstalledPluginsHook.jsx";
import * as React from "react";
export function InitializeDefaultPlugins() {
  let [enabledPluginsMap3, setEnabledPluginsMap3] = useEnabledPluginsMap3({}),
    [pluginsFilled, setPluginsFilled] = usePluginsFilled(false),
    [value, callback, value2] = InstalledPluginsHook(null),
    [userPluginSettings2, setUserPluginSettings2] = useUserPluginSettings2({}),
    { managed } = useChatRuntimeContext().serverHostConfig;
  React.useEffect(() => {
    if (!managed && value2 && null !== value)
      try {
        setEnabledPluginsMap3((previousEnabledPluginsMap3 = {}) => {
          let record = {},
            found = getProviderTools().find(
              (item) => "PROVIDER_WEB_SEARCH" === item.providerToolID,
            );
          return (found &&
            void 0 === previousEnabledPluginsMap3[found.id] &&
            (record[found.id] = {
              enabled: true,
            }),
          ToolboxSection6.f.turnedOnByDefault &&
            void 0 === previousEnabledPluginsMap3[ToolboxSection6.f.id] &&
            (record[ToolboxSection6.f.id] = {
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
