import { useEnabledPluginsMap3, usePluginsFilled, InstalledPluginsHookApi, useUserPluginSettings2, ChatRuntimeContextApi, ChatUtilitiesApi, ToolboxSection6, BuiltInPluginCatalogApi } from "../ChatPage.jsx";
import * as React from "react";
export function InitializeDefaultPlugins() {
  let [enabledPluginsMap3, setEnabledPluginsMap3] = useEnabledPluginsMap3({}),
    [pluginsFilled, setPluginsFilled] = usePluginsFilled(false),
    [n, i, r] = (0, InstalledPluginsHookApi.f)(null),
    [userPluginSettings2, setUserPluginSettings2] = useUserPluginSettings2({}),
    {
      managed
    } = (0, ChatRuntimeContextApi.s)().serverHostConfig;
  return React.useEffect(() => {
    if (!managed && r && null !== n) try {
      if (setEnabledPluginsMap3((e = {}) => {
        let t = {},
          s = (0, ChatUtilitiesApi.getProviderTools)().find(e => "PROVIDER_WEB_SEARCH" === e.providerToolID);
        return (s && void 0 === e[s.id] && (t[s.id] = {
          enabled: true
        }), ToolboxSection6.f.turnedOnByDefault && void 0 === e[ToolboxSection6.f.id] && (t[ToolboxSection6.f.id] = {
          enabled: true
        }), Object.keys(t).length) ? {
          ...e,
          ...t
        } : e;
      }), pluginsFilled) return;
      let e = Object.keys(userPluginSettings2 || {}),
        n = BuiltInPluginCatalogApi.default.filter(t => t.preInstalled || e.includes(t.id));
      i(e => [...n, ...e].filter((e, t, s) => s.findIndex(t => t.uuid === e.uuid) === t)), setPluginsFilled(true);
    } catch (error) {
      console.error(error);
    }
  }, [n, r, userPluginSettings2]), null;
}
