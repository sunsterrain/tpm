import { ServerHostConfigContext_H } from "./ServerHostConfigContext.jsx";
import { ApplicationConstants_$ } from "./ApplicationConstants.jsx";
import { LocalState_f } from "../LocalState.jsx";
let useSidebarTheme = LocalState_f("useSidebarTheme");
const SidebarThemeHook_f = (e = ApplicationConstants_$) => {
  let l = ServerHostConfigContext_H(),
    [sidebarTheme, setSidebarTheme] = useSidebarTheme(e),
    s = l?.themeSettings?.selected;
  return "green" === s || "purple" === s ? ["always-dark", setSidebarTheme] : [l?.metadata?.sidebarTheme || sidebarTheme, setSidebarTheme];
};
export { SidebarThemeHook_f };
