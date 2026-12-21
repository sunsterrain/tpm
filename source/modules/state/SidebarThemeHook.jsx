import { useServerHostConfig } from "./ServerHostConfigContext.jsx";
import { FOLLOW_APP_THEME } from "./ApplicationConstants.jsx";
import { LocalState } from "../LocalState.jsx";
let useSidebarTheme = LocalState("useSidebarTheme");
const SidebarThemeHook = (value = FOLLOW_APP_THEME) => {
  let serverHostConfig = useServerHostConfig(),
    [sidebarTheme, setSidebarTheme] = useSidebarTheme(value),
    selected = serverHostConfig?.themeSettings?.selected;
  return "green" === selected || "purple" === selected
    ? ["always-dark", setSidebarTheme]
    : [
        serverHostConfig?.metadata?.sidebarTheme || sidebarTheme,
        setSidebarTheme,
      ];
};
export { SidebarThemeHook };
