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
    [n, i, r] = InstalledPluginsHook(null),
    [userPluginSettings2, setUserPluginSettings2] = useUserPluginSettings2({}),
    { managed } = useChatRuntimeContext().serverHostConfig;
  React.useEffect(() => {
    if (!managed && r && null !== n)
      try {
        setEnabledPluginsMap3((e = {}) => {
          let t = {},
            s = getProviderTools().find(
              (e) => "PROVIDER_WEB_SEARCH" === e.providerToolID,
            );
          return (s &&
            void 0 === e[s.id] &&
            (t[s.id] = {
              enabled: true,
            }),
          ToolboxSection6.f.turnedOnByDefault &&
            void 0 === e[ToolboxSection6.f.id] &&
            (t[ToolboxSection6.f.id] = {
              enabled: true,
            }),
          Object.keys(t).length)
            ? {
                ...e,
                ...t,
              }
            : e;
        });
        if (pluginsFilled) return;
        let e = Object.keys(userPluginSettings2 || {}),
          n = BuiltInPluginCatalog.filter(
            (t) => t.preInstalled || e.includes(t.id),
          );
        i((e) =>
          [...n, ...e].filter(
            (e, t, s) => s.findIndex((t) => t.uuid === e.uuid) === t,
          ),
        );
        setPluginsFilled(true);
      } catch (error) {
        console.error(error);
      }
  }, [n, r, userPluginSettings2]);
  return null;
}
