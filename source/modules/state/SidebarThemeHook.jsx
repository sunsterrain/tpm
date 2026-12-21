import { ServerHostConfigContextApi as ServerHostConfigContextApiImport } from "./ServerHostConfigContext.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "./ApplicationConstants.jsx";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
let SidebarThemeHookApi;
var ServerHostConfigContextApi = ServerHostConfigContextApiImport,
  ApplicationConstantsApi = ApplicationConstantsApiImport;
let useSidebarTheme = (0, LocalStateApiImport.f)("useSidebarTheme");
SidebarThemeHookApi = {
  f: (e = ApplicationConstantsApi.$) => {
    let l = (0, ServerHostConfigContextApi.H)(),
      [sidebarTheme, setSidebarTheme] = useSidebarTheme(e),
      s = l?.themeSettings?.selected;
    return "green" === s || "purple" === s ? ["always-dark", setSidebarTheme] : [l?.metadata?.sidebarTheme || sidebarTheme, setSidebarTheme];
  }
};
export { SidebarThemeHookApi };
