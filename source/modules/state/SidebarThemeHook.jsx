import { useServerHostConfig } from "./ServerHostConfigContext.jsx";
import { FOLLOW_APP_THEME } from "./ApplicationConstants.jsx";
import { LocalState } from "../LocalState.jsx";
let useSidebarTheme = LocalState("useSidebarTheme");
const SidebarThemeHook = (e = FOLLOW_APP_THEME) => {
  let l = useServerHostConfig(),
    [sidebarTheme, setSidebarTheme] = useSidebarTheme(e),
    s = l?.themeSettings?.selected;
  return "green" === s || "purple" === s
    ? ["always-dark", setSidebarTheme]
    : [l?.metadata?.sidebarTheme || sidebarTheme, setSidebarTheme];
};
export { SidebarThemeHook };
